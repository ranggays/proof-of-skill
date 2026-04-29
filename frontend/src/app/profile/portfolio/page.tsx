'use client'

import { useEffect, useState } from 'react'
import { useWallet } from '@solana/wallet-adapter-react'
import { useConnection } from '@solana/wallet-adapter-react'
import { Shield, ExternalLink, Calendar } from 'lucide-react'
import { RecordCard } from '@/components/ui/RecordCard'
import { useUserRecords } from '@/hooks/useUserRecords'
import { fetchUserProfile, type UserProfileAccount } from '@/lib/'

export default function ProfilePage() {
  const { publicKey } = useWallet()
  const { connection } = useConnection()
  const { records, isLoading: recordsLoading } = useUserRecords(publicKey?.toBase58() ?? null)
  const [profile, setProfile] = useState<UserProfileAccount | null>(null)
  const [profileLoading, setProfileLoading] = useState(true)

  useEffect(() => {
    if (!publicKey) { setProfileLoading(false); return }

    fetchUserProfile(connection, publicKey)
      .then(setProfile)
      .catch(() => setProfile(null))
      .finally(() => setProfileLoading(false))
  }, [publicKey, connection])

  if (!publicKey) return (
    <div className="py-20 text-center">
      <p className="font-mono text-[11px] text-text3">Connect wallet untuk melihat portofolio.</p>
    </div>
  )

  return (
    <div className="max-w-2xl mx-auto px-6 py-16">
      <div className="flex items-center gap-2 mb-8 opacity-40">
        <Shield size={12} className="text-sol-green" />
        <p className="font-mono text-[10px] uppercase tracking-[0.2em]">
          Public Audit · Real-time Solana Data
        </p>
      </div>

      <div
        className="relative overflow-hidden p-8 border border-white/6"
        style={{ background: 'rgba(255,255,255,0.01)', borderRadius: 24 }}
      >
        <div className="flex flex-col md:flex-row md:items-center gap-6 mb-10">
          <div className="w-20 h-20 rounded-2xl bg-grad p-0.5">
            <div className="w-full h-full rounded-[14px] bg-bg flex items-center justify-center font-syne font-bold text-2xl text-text1">
              {profile?.username?.charAt(0) ?? publicKey.toBase58().charAt(0).toUpperCase()}
            </div>
          </div>

          <div className="flex-1">
            {profileLoading ? (
              <div className="space-y-2">
                <div className="h-7 w-40 rounded bg-white/5 animate-pulse" />
                <div className="h-4 w-64 rounded bg-white/5 animate-pulse" />
              </div>
            ) : (
              <>
                <h1 className="font-syne font-extrabold text-[24px] text-text1 mb-1 tracking-tight">
                  {profile?.username ?? 'Profil belum dibuat'}
                </h1>
                <p className="text-[14px] text-text2 leading-relaxed mb-4 max-w-md">
                  {profile?.bio ?? '—'}
                </p>
              </>
            )}

            <div className="flex flex-wrap gap-3">
              <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/5 font-mono text-[10px] text-text3">
                <span className="w-1.5 h-1.5 rounded-full bg-sol-green" />
                {publicKey.toBase58().slice(0, 4)}...{publicKey.toBase58().slice(-4)}
              </div>
              {profile?.createdAt && (
                <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/5 font-mono text-[10px] text-text3">
                  <Calendar size={10} />
                  Joined {new Date(Number(profile.createdAt) * 1000).toLocaleDateString('id-ID', { month: 'long', year: 'numeric' })}
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5">
          <h2 className="font-mono text-[10px] uppercase tracking-widest text-text3 mb-6">
            Skill Terverifikasi On-Chain
          </h2>

          {recordsLoading ? (
            [1, 2].map(i => (
              <div key={i} className="h-16 rounded-xl bg-white/2 border border-white/5 animate-pulse mb-3" />
            ))
          ) : records.length === 0 ? (
            <p className="font-mono text-[11px] text-text3 text-center py-8">
              Belum ada skill yang terverifikasi.
            </p>
          ) : (
            <div className="space-y-3">
              {records.map(record => (
                <RecordCard key={record.skill} record={record} />
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="mt-8 text-center space-y-2">
        <p className="font-mono text-[10px] text-white/20">
          Data ditarik langsung dari Solana Devnet
        </p>
        <a
          href={`https://explorer.solana.com/address/${publicKey.toBase58()}?cluster=devnet`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 font-mono text-[10px] text-sol-green hover:underline opacity-60"
        >
          Lihat di Solana Explorer <ExternalLink size={10} />
        </a>
      </div>
    </div>
  )
}