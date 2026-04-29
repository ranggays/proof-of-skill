'use client'

import { useState } from 'react'
import { UserPlus, Sparkles, ShieldCheck } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { useWallet, useConnection } from '@solana/wallet-adapter-react'
import { txCreateUserProfile } from '@/lib/'
import { useToast } from '@/hooks/useToast'

export default function CreateProfilePage() {
  const { wallet, publicKey } = useWallet()
  const { connection } = useConnection()
  const router = useRouter()

  const [username, setUsername] = useState('')
  const [bio, setBio] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!wallet || !publicKey) return

    setIsLoading(true)
    setError('')

    try {
      await txCreateUserProfile(connection, wallet.adapter as any, username.trim(), bio.trim())
      router.push('/profile')
    } catch (err: any) {
      const msg = err?.message ?? ''
      if (
        msg.includes('already in use') ||
        msg.includes('already been processed') ||
        msg.includes('This transaction has already')
      ) {
        router.push('/profile')
      } else {
        setError(msg || 'Transaksi gagal, coba lagi.')
      }
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="max-w-md mx-auto px-6 py-20">
      <div className="text-center mb-10">
        <div className="w-16 h-16 bg-sol-green/10 text-sol-green rounded-2xl flex items-center justify-center mx-auto mb-4 border border-sol-green/20">
          <UserPlus size={28} />
        </div>
        <h1 className="font-syne font-extrabold text-[24px] text-text1 mb-2">Setup Identitas</h1>
        <p className="text-text3 text-[13px] font-mono">Pilar 2: On-Chain Identity Setup</p>
      </div>

      <form onSubmit={handleCreate} className="space-y-6">
        <div className="space-y-2">
          <label className="font-mono text-[11px] text-text3 uppercase ml-1">
            Username <span className="text-text3 normal-case">(max 20 karakter)</span>
          </label>
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="misal: ranggasaputra"
            maxLength={20}
            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-text1 focus:border-sol-green/50 outline-none transition-all font-mono text-[14px]"
            required
          />
        </div>

        <div className="space-y-2">
          <label className="font-mono text-[11px] text-text3 uppercase ml-1">
            Bio Singkat <span className="text-text3 normal-case">(max 50 karakter)</span>
          </label>
          <textarea
            value={bio}
            onChange={(e) => setBio(e.target.value)}
            placeholder="Ceritakan sedikit tentang dirimu..."
            maxLength={50}
            rows={3}
            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-text1 focus:border-sol-green/50 outline-none transition-all font-sans text-[14px]"
            required
          />
          <p className="font-mono text-[9px] text-text3 text-right">{bio.length}/50</p>
        </div>

        <div className="p-4 rounded-xl bg-sol-purple/5 border border-sol-purple/10 flex gap-3">
          <ShieldCheck size={18} className="text-sol-purple shrink-0 mt-0.5" />
          <p className="text-[11px] text-text2 leading-relaxed">
            Data ini akan disimpan di Solana Devnet. Kamu perlu sedikit SOL untuk biaya rent akun PDA.
          </p>
        </div>

        {error && (
          <p className="font-mono text-[11px] text-danger text-center">{error}</p>
        )}

        <button
          type="submit"
          disabled={isLoading || !username.trim()}
          className="w-full bg-sol-green text-bg font-syne font-bold py-4 rounded-xl hover:opacity-90 disabled:opacity-40 transition-all flex items-center justify-center gap-2"
        >
          {isLoading ? (
            <>
              <span className="w-4 h-4 border-2 border-bg/30 border-t-bg rounded-full animate-spin" />
              Menunggu signature...
            </>
          ) : (
            <>Simpan ke Blockchain <Sparkles size={16} /></>
          )}
        </button>
      </form>
    </div>
  )
}