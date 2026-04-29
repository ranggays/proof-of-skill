'use client'

import { useEffect, useState } from 'react'
import { CheckCircle, Plus, Shield, Users, Database, X, Sparkles, Lock } from 'lucide-react'
import { ADMIN_WALLET, SKILL_CATEGORIES } from '@/lib/data'
import { useWallet, useConnection } from '@solana/wallet-adapter-react'
import { PublicKey } from '@solana/web3.js'
import { txAddMentor, txVerifyLearning, fetchAllMentors, type MentorAccount } from '@/lib/'
import { SolanaToast } from '@/components/ui/SolanaToast'
import { useToast } from '@/hooks/useToast'

interface Submission {
  id: string
  taskId: string
  userWallet: string
  skill: string
  level: number
  answer: string
  timestamp: number
  status: 'pending' | 'approved' | 'rejected'
  proofHash?: string
}

const ON_CHAIN_ACCOUNTS = [
  { name: 'GlobalConfig', fields: 'admin_pubkey', color: 'rgba(20,241,149,0.05)', border: 'rgba(20,241,149,0.15)' },
  { name: 'Mentor', fields: 'mentor_wallet\nskill_specialty', color: 'rgba(153,69,255,0.05)', border: 'rgba(153,69,255,0.15)' },
  { name: 'UserProfile', fields: 'username\nbio\ncreated_at', color: 'rgba(0,194,255,0.05)', border: 'rgba(0,194,255,0.15)' },
  { name: 'LearningRecord', fields: 'skill\nlevel\np_hash\nverifier', color: 'rgba(255,77,106,0.05)', border: 'rgba(255,77,106,0.15)' },
]

export default function AdminPage() {
  const { publicKey, wallet } = useWallet()
  const { connection } = useConnection()

  const [submissions, setSubmissions] = useState<Submission[]>([])
  const [mentors, setMentors] = useState<MentorAccount[]>([])
  const { toast, showToast, hideToast } = useToast()
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [newMentor, setNewMentor] = useState({ wallet: '', skill: 'JavaScript' })
  const [loadingId, setLoadingId] = useState<string | null>(null)
  const [isMentor, setIsMentor] = useState(false)
  const [isInitialLoading, setIsInitialLoading] = useState(true)

  const isAdmin = publicKey?.toBase58() === ADMIN_WALLET

  const mentorData = mentors.find(m => m.mentorWallet.toBase58() === publicKey?.toBase58())
  const mentorSkill = isMentor && !isAdmin ? mentorData?.skill : null

  const pending = submissions.filter(s => {
    if (s.status !== 'pending') return false
    if (isAdmin) return true
    return s.skill === mentorSkill
  })

  useEffect(() => {
    const init = async () => {
      setIsInitialLoading(true)
      try {
        const subRes = await fetch('/api/submissions')
        const subData = await subRes.json()
        setSubmissions(subData)

        const mentorResults = await fetchAllMentors(connection)
        const mentorAccounts = mentorResults.map(r => r.account)
        setMentors(mentorAccounts)

        if (publicKey) {
          const found = mentorAccounts.some(
            m => m.mentorWallet.toBase58() === publicKey.toBase58()
          )
          setIsMentor(found)
        }
      } catch (err) {
        showToast('error','Gagal sinkronisasi data on-chain')
      } finally {
        setIsInitialLoading(false)
      }
    }

    init()
  }, [publicKey, connection])

  const approve = async (sub: Submission) => {
    if (!wallet || !publicKey) { showToast('warn','Connect wallet dulu'); return }
    setLoadingId(sub.id)

    try {
      const encoded = new TextEncoder().encode(sub.answer)
      const hashBuffer = await crypto.subtle.digest('SHA-256', encoded)
      const proofHash = Array.from(new Uint8Array(hashBuffer))
        .map(b => b.toString(16).padStart(2, '0'))
        .join('')

      try {
        await txVerifyLearning(
          connection,
          wallet.adapter as any,
          new PublicKey(sub.userWallet),
          sub.skill,
          sub.id,
          proofHash
        )
      } catch (onChainErr: any) {
        const msg = onChainErr?.message ?? ''
        if (msg.includes('DuplicateSubmission') || msg.includes('already in use')) {
          showToast('pending','Status on-chain sudah terupdate, menyelaraskan database...')
          await syncSubmissionStatus(sub.id, proofHash)
          return
        }
        if (msg.includes('MentorSkillMismatch')) {
          showToast('error','Error: Skill Anda tidak cocok untuk memverifikasi ini')
          return
        }
        throw onChainErr
      }

      await syncSubmissionStatus(sub.id, proofHash)
    } catch (err: any) {
      showToast('error',`Error: ${err?.message ?? 'Transaksi gagal'}`)
    } finally {
      setLoadingId(null)
    }
  }

  const syncSubmissionStatus = async (id: string, proofHash: string) => {
  try {
    const res = await fetch(`/api/submissions/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status: 'approved', proofHash }),
    })

    if (!res.ok) {
      const errText = await res.text()
      console.error('PATCH gagal:', res.status, errText)
    } else {
      const data = await res.json()
      console.log('PATCH sukses:', data)
    }
  } catch (err) {
    console.error('PATCH error:', err)
  }

  setSubmissions(prev =>
    prev.map(s => s.id === id ? { ...s, status: 'approved', proofHash } : s)
  )
  showToast('success','Verification Successful! On-chain level updated.')
}

  const reject = async (id: string) => {
    setLoadingId(id)
    try {
      await fetch(`/api/submissions/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: 'rejected' }),
      })
      setSubmissions(prev =>
        prev.map(s => s.id === id ? { ...s, status: 'rejected' } : s)
      )
      showToast('success','Submission ditolak')
    } catch {
      showToast('error','Gagal update status')
    } finally {
      setLoadingId(null)
    }
  }

  const handleAddMentor = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!wallet || !publicKey) return
    try {
      await txAddMentor(connection, wallet.adapter as any, new PublicKey(newMentor.wallet), newMentor.skill)
      showToast('success','Mentor baru berhasil didaftarkan!')
      setIsModalOpen(false)
      const results = await fetchAllMentors(connection)
      setMentors(results.map(r => r.account))
    } catch (err: any) {
      showToast('error',`Error: ${err?.message}`)
    }
  }

  if (isInitialLoading) {
    return <div className="max-w-5xl mx-auto px-6 py-32 text-center font-mono text-text3">Syncing Authority...</div>
  }

  if (!publicKey) {
    return (
      <div className="max-w-5xl mx-auto px-6 py-32 text-center">
        <Lock className="mx-auto mb-6 text-text3 opacity-20" size={48} />
        <p className="font-syne font-bold text-text2 uppercase tracking-widest">Connect wallet to access Authority Panel</p>
      </div>
    )
  }

  if (!isAdmin && !isMentor) {
    return (
      <div className="max-w-5xl mx-auto px-6 py-16">
        <div className="flex items-center gap-3 mb-16">
          <Shield size={24} className="text-sol-green" />
          <h1 className="font-syne font-extrabold text-[32px] text-text1 uppercase">Authority Panel</h1>
        </div>
        <div className="py-32 text-center rounded-4xl border border-dashed border-white/10 bg-white/1">
          <Shield size={40} className="mx-auto mb-6 text-red-500/50" />
          <p className="font-syne font-bold text-[18px] text-text1 mb-2">ACCESS DENIED</p>
          <p className="font-mono text-[11px] text-text3 max-w-xs mx-auto">
            Wallet {publicKey.toBase58().slice(0, 8)}... tidak terdaftar sebagai Admin atau Mentor dalam sistem Proof.
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-5xl mx-auto px-6 py-16">
      {toast && (
        <div className="fixed bottom-10 right-10 z-50 px-6 py-4 rounded-2xl font-mono text-[12px] bg-bg border border-sol-green/30 text-sol-green shadow-xl animate-in slide-in-from-right-5">
          {toast && <SolanaToast {...toast} onClose={hideToast} />}
        </div>
      )}

      {isModalOpen && (
        <div className="fixed inset-0 z-60 flex items-center justify-center bg-bg/80 backdrop-blur-sm p-4">
          <div className="w-full max-w-md bg-bg border border-white/10 rounded-4xl p-8 shadow-2xl">
            <div className="flex items-center justify-between mb-8">
              <h2 className="font-syne font-bold text-text1 uppercase text-[15px] tracking-widest">Register New Mentor</h2>
              <button onClick={() => setIsModalOpen(false)} className="text-text3 hover:text-text1"><X size={20} /></button>
            </div>
            <form onSubmit={handleAddMentor} className="space-y-6">
              <div className="space-y-2">
                <label className="font-mono text-[10px] text-text3 uppercase ml-1">Mentor Wallet Address</label>
                <input
                  type="text" required placeholder="Paste pubkey..."
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 font-mono text-[12px] text-text1 outline-none focus:border-sol-green/30 transition-all"
                  onChange={(e) => setNewMentor({ ...newMentor, wallet: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <label className="font-mono text-[10px] text-text3 uppercase ml-1">Skill Specialty</label>
                <select
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 font-mono text-[12px] text-text2 outline-none cursor-pointer"
                  onChange={(e) => setNewMentor({ ...newMentor, skill: e.target.value })}
                >
                  {SKILL_CATEGORIES.map(cat => <option key={cat} value={cat} className="bg-bg">{cat}</option>)}
                </select>
              </div>
              <button type="submit" className="w-full py-4 rounded-2xl bg-sol-green text-bg font-syne font-black text-[12px] hover:opacity-90 flex items-center justify-center gap-2">
                <Sparkles size={16} /> REGISTER ON-CHAIN
              </button>
            </form>
          </div>
        </div>
      )}

      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
        <div>
          <div className="flex items-center gap-3 mb-3">
            <div className="p-2.5 rounded-xl bg-sol-green/10 text-sol-green border border-sol-green/20">
              <Shield size={24} />
            </div>
            <h1 className="font-syne font-extrabold text-[32px] text-text1 uppercase tracking-tighter">Authority Panel</h1>
            {isAdmin && (
              <span className="px-3 py-1 rounded-full bg-sol-purple/10 border border-sol-purple/20 text-sol-purple font-mono text-[10px] font-bold tracking-widest">
                SUPER ADMIN
              </span>
            )}
            {isMentor && !isAdmin && (
              <span className="px-3 py-1 rounded-full bg-sol-green/10 border border-sol-green/20 text-sol-green font-mono text-[10px] font-bold tracking-widest uppercase">
                MENTOR: {mentorSkill}
              </span>
            )}
          </div>
          <p className="font-mono text-[11px] text-text3 tracking-wider uppercase">
            {publicKey.toBase58()}
          </p>
        </div>
        {isAdmin && (
          <button
            onClick={() => setIsModalOpen(true)}
            className="flex items-center gap-2 px-6 py-3 bg-sol-green text-bg font-syne font-black text-[12px] rounded-2xl hover:scale-[1.02] active:scale-95 transition-all"
          >
            <Plus size={16} /> ADD MENTOR
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
        <div className="lg:col-span-1 space-y-6">
          <div className="p-8 rounded-4xl bg-white/2 border border-white/5">
            <div className="flex items-center gap-3 mb-8 text-text2">
              <Users size={18} className="text-sol-purple" />
              <h2 className="font-syne font-bold text-[14px] uppercase tracking-widest">Registered Mentors</h2>
            </div>
            <div className="space-y-5">
              {mentors.map(m => (
                <div key={m.mentorWallet.toBase58()} className="pb-5 border-b border-white/5 last:border-0 last:pb-0">
                  <div className="font-mono text-[10px] text-text3">{m.mentorWallet.toBase58().slice(0, 16)}...</div>
                  <div className="flex items-center justify-between mt-1.5">
                    <span className="font-mono text-[9px] text-text3 opacity-50 italic">authorized</span>
                    <span className="text-[9px] font-mono text-sol-green bg-sol-green/5 px-2 py-0.5 rounded-md border border-sol-green/10 uppercase font-bold">
                      {m.skill}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-2">
          <div className="rounded-4xl bg-white/2 border border-white/5 overflow-hidden">
            <div className="px-8 py-5 bg-white/2 border-b border-white/5 flex items-center justify-between">
              <h2 className="font-syne font-bold text-[14px] uppercase tracking-widest text-text2">Verification Queue</h2>
              <span className="font-mono text-[10px] text-sol-purple bg-sol-purple/5 px-3 py-1 rounded-full border border-sol-purple/20 font-bold">
                {pending.length} PENDING
              </span>
            </div>

            <div className="divide-y divide-white/5">
              {pending.length === 0 ? (
                <div className="py-24 text-center">
                  <p className="font-mono text-[12px] text-text3 uppercase tracking-[0.3em]">No work in your specialty</p>
                </div>
              ) : (
                pending.map(sub => (
                  <div key={sub.id} className="p-8 hover:bg-white/1 transition-colors">
                    <div className="flex items-start justify-between mb-6">
                      <div>
                        <h3 className="font-syne font-bold text-text1 text-[17px] mb-1">{sub.userWallet.slice(0, 12)}...</h3>
                        <p className="font-mono text-[10px] text-text3 uppercase tracking-wider">
                          Skill: <span className="text-sol-green">{sub.skill}</span> · Task: {sub.taskId}
                        </p>
                      </div>
                      <div className="font-mono text-[9px] text-text3 bg-white/5 px-3 py-1 rounded-lg border border-white/5 uppercase">
                        {new Date(sub.timestamp).toLocaleDateString('id-ID')}
                      </div>
                    </div>

                    <div className="bg-black/30 rounded-2xl p-6 border border-white/5 mb-8">
                      <div className="font-mono text-[10px] text-text3 uppercase mb-4 tracking-widest">User Code Submission</div>
                      <pre className="font-mono text-[13px] text-text1 whitespace-pre-wrap leading-relaxed">
                        {sub.answer}
                      </pre>
                    </div>

                    <div className="flex gap-4">
                      <button
                        onClick={() => approve(sub)}
                        disabled={loadingId === sub.id}
                        className="flex-1 flex items-center justify-center gap-3 py-4 rounded-2xl bg-sol-green text-bg font-syne font-black text-[12px] hover:opacity-90 disabled:opacity-40 transition-all"
                      >
                        <CheckCircle size={16} />
                        {loadingId === sub.id ? 'Processing...' : 'APPROVE ON-CHAIN'}
                      </button>
                      <button
                        onClick={() => reject(sub.id)}
                        disabled={loadingId === sub.id}
                        className="px-8 py-4 rounded-2xl border border-white/10 text-text3 font-syne font-bold text-[12px] hover:bg-white/5 disabled:opacity-40 uppercase tracking-widest transition-all"
                      >
                        Reject
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="p-10 rounded-[40px] bg-white/1 border border-white/5">
        <div className="flex items-center gap-3 mb-10 text-text3">
          <Database size={18} />
          <h2 className="font-mono text-[11px] uppercase tracking-[0.4em]">Solana Program State Architecture</h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
          {ON_CHAIN_ACCOUNTS.map(acc => (
            <div key={acc.name} style={{ backgroundColor: acc.color, borderColor: acc.border }} className="p-6 border rounded-3xl">
              <div className="font-syne font-bold text-[14px] text-text1 mb-4 uppercase tracking-tighter">{acc.name}</div>
              <pre className="font-mono text-[10px] text-text3 leading-loose">{acc.fields}</pre>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}