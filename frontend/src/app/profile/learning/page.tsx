'use client'

import { useEffect, useState } from 'react'
import { useWallet } from '@solana/wallet-adapter-react'
import { Clock, CheckCircle2, XCircle, Terminal } from 'lucide-react'
import { useUserRecords } from '@/hooks/useUserRecords' 

interface Submission {
  id: string
  taskId: string
  userWallet: string
  skill: string
  answer: string
  timestamp: number
  status: 'pending' | 'approved' | 'rejected'
  proofHash?: string
}

export default function LearningProgressPage() {
  const { publicKey } = useWallet()
  const { records, isLoading: recordsLoading } = useUserRecords(publicKey?.toBase58() ?? null)
  const [submissions, setSubmissions] = useState<Submission[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    if (!publicKey) { setIsLoading(false); return }

    fetch('/api/submissions')
      .then(res => res.json())
      .then((data: Submission[]) => {
        const mine = data
          .filter((s: any) => s.userWallet === publicKey.toBase58())
          .sort((a, b) => b.timestamp - a.timestamp)
          .filter((v, i, a) => a.findIndex(t => t.taskId === v.taskId) === i);
          
        setSubmissions(mine)
      })
      .catch(() => setSubmissions([]))
      .finally(() => setIsLoading(false))
  }, [publicKey])

  const mainLoading = isLoading || recordsLoading

  return (
    <div className="space-y-10">
      <div>
        <h1 className="font-syne font-extrabold text-[28px] text-text1 mb-2 tracking-tight uppercase">
          Learning Path
        </h1>
        <p className="font-mono text-[11px] text-text3 uppercase tracking-widest">
          Riwayat pengerjaan modul & status verifikasi on-chain
        </p>
      </div>

      <div className="space-y-4">
        {mainLoading ? (
          [1, 2, 3].map(i => (
            <div key={i} className="h-20 rounded-2xl bg-white/2 border border-white/5 animate-pulse" />
          ))
        ) : submissions.length === 0 ? (
          <div className="py-20 text-center border border-dashed border-white/10 rounded-3xl">
            <Terminal size={32} className="mx-auto mb-4 text-text3 opacity-20" />
            <p className="font-syne font-bold text-text2">Belum ada tugas dikerjakan</p>
            <p className="font-mono text-[11px] text-text3 mt-1">
              Selesaikan modul pertamamu di halaman kurikulum.
            </p>
          </div>
        ) : (
          submissions.map((sub) => {
            const isVerified = sub.status === 'approved'
            const isPending  = sub.status === 'pending'
            
            const onChainSkill = records.find(r => r.skill === sub.skill)
            const currentLevel = onChainSkill ? onChainSkill.level : 0

            return (
              <div
                key={sub.id}
                className="group flex items-center justify-between p-5 rounded-2xl bg-white/2 border border-white/5 hover:border-white/10 transition-all"
              >
                <div className="flex items-center gap-5">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center border ${
                    isVerified ? 'bg-sol-green/5 border-sol-green/20 text-sol-green' :
                    isPending  ? 'bg-sol-purple/5 border-sol-purple/20 text-sol-purple' :
                                 'bg-danger/5 border-danger/20 text-danger'
                  }`}>
                    {isVerified ? <CheckCircle2 size={20} /> : isPending ? <Clock size={20} /> : <XCircle size={20} />}
                  </div>

                  <div>
                    <div className="flex items-center gap-3 mb-1">
                      <h3 className="font-syne font-bold text-text1 text-[15px]">{sub.taskId}</h3>
                      <span className="font-mono text-[9px] px-1.5 py-0.5 rounded bg-white/5 text-text3 border border-white/5 uppercase">
                        {sub.skill}
                      </span>
                    </div>
                    <p className="font-mono text-[10px] text-text3 uppercase tracking-tighter">
                      Submitted: {new Date(sub.timestamp).toLocaleDateString('id-ID')} · ID: {sub.id}
                    </p>
                    {isVerified && sub.proofHash && (
                      <p className="font-mono text-[9px] text-sol-green mt-1">
                        proof: {sub.proofHash.slice(0, 16)}...
                      </p>
                    )}
                  </div>
                </div>

                <div className="text-right hidden sm:block">
                  <div className={`font-syne font-black text-[14px] ${isVerified && currentLevel > 0 ? 'text-sol-green' : 'text-text3'}`}>
                    {isVerified && currentLevel > 0 ? `LEVEL ${currentLevel}` : 'VERIFYING...'}
                  </div>
                  <div className="font-mono text-[9px] text-text3 uppercase tracking-widest">
                    {sub.status}
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  )
}