'use client'

import { useEffect, useState } from 'react'
import { Trophy, Clock, BookOpen, ChevronRight } from 'lucide-react'
import Link from 'next/link'
import { useWallet, useConnection } from '@solana/wallet-adapter-react'
import { useUserRecords } from '@/hooks/useUserRecords'
import { fetchLeaderboard, type LeaderboardEntry } from '@/lib/'

export default function UserDashboard() {
  const { publicKey } = useWallet()
  const { connection } = useConnection()

  const { records, isLoading } = useUserRecords(publicKey?.toBase58() ?? null)

  const [pendingCount, setPendingCount] = useState(0)
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([])
  const [leaderboardLoading, setLeaderboardLoading] = useState(true)

  useEffect(() => {
    if (!publicKey) return
    fetch('/api/submissions')
      .then(res => res.json())
      .then((data: any[]) => {
        const count = data.filter(
          s => s.userWallet === publicKey.toBase58() && s.status === 'pending'
        ).length
        setPendingCount(count)
      })
      .catch(() => setPendingCount(0))
  }, [publicKey])

  useEffect(() => {
    fetchLeaderboard(connection, 5)
      .then(setLeaderboard)
      .catch(() => setLeaderboard([]))
      .finally(() => setLeaderboardLoading(false))
  }, [connection])

  return (
    <div className="space-y-10">
      <div>
        <h1 className="font-syne font-extrabold text-[28px] text-text1 mb-2 tracking-tight uppercase">
          Overview
        </h1>
        <p className="font-mono text-[11px] text-text3 uppercase tracking-widest">
          Statistik Belajar On-Chain Anda
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

        <div className="lg:col-span-2 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-6 rounded-2xl bg-white/2 border border-white/5 flex items-center gap-5">
              <div className="w-12 h-12 rounded-xl bg-sol-green/10 flex items-center justify-center text-sol-green">
                <BookOpen size={20} />
              </div>
              <div>
                <div className="text-2xl font-syne font-bold text-text1">
                  {isLoading
                    ? <span className="inline-block w-6 h-6 rounded bg-white/10 animate-pulse" />
                    : records.length}
                </div>
                <div className="font-mono text-[10px] text-text3 uppercase">Skill Terverifikasi</div>
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-white/2 border border-white/5 flex items-center gap-5">
              <div className="w-12 h-12 rounded-xl bg-sol-purple/10 flex items-center justify-center text-sol-purple">
                <Clock size={20} />
              </div>
              <div>
                <div className="text-2xl font-syne font-bold text-text1">{pendingCount}</div>
                <div className="font-mono text-[10px] text-text3 uppercase">Pending Review</div>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between mb-2">
              <h2 className="font-syne font-bold text-[14px] text-text2 uppercase tracking-wider">
                Aktivitas Terakhir
              </h2>
              <Link href="/profile/learning" className="font-mono text-[10px] text-text3 hover:text-sol-green transition-colors">
                Lihat Semua
              </Link>
            </div>

            {isLoading ? (
              [1, 2, 3].map(i => (
                <div key={i} className="h-16 rounded-xl bg-white/2 border border-white/5 animate-pulse" />
              ))
            ) : records.length === 0 ? (
              <div className="py-12 text-center rounded-xl border border-dashed border-white/10">
                <p className="font-mono text-[11px] text-text3">Belum ada skill yang terverifikasi.</p>
                <Link href="/tasks" className="font-mono text-[11px] text-sol-green hover:underline mt-2 inline-block">
                  Mulai kerjakan tugas →
                </Link>
              </div>
            ) : (
              [...records]
                .sort((a, b) => Number(b.updatedAt - a.updatedAt))
                .slice(0, 3)
                .map(rec => (
                  <div
                    key={rec.skill}
                    className="p-4 rounded-xl bg-white/1 border border-white/5 flex items-center justify-between group hover:bg-white/3 transition-all"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center text-text3 group-hover:text-sol-green transition-colors">
                        <Trophy size={16} />
                      </div>
                      <div>
                        <h4 className="font-syne font-bold text-sm text-text1">{rec.skill}</h4>
                        <p className="font-mono text-[10px] text-text3 uppercase">
                          Sertifikasi Level {rec.level}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-[9px] text-text3 hidden md:block">
                        {rec.proofHash.slice(0, 10)}...
                      </span>
                      <ChevronRight size={14} className="text-text3" />
                    </div>
                  </div>
                ))
            )}
          </div>
        </div>

        <div className="lg:col-span-1">
          <div className="p-6 rounded-3xl bg-sol-purple/[0.03] border border-sol-purple/10">
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-2">
                <Trophy size={16} className="text-sol-purple" />
                <h2 className="font-syne font-bold text-[13px] text-sol-purple uppercase tracking-widest">
                  Top Learners
                </h2>
              </div>
              <span className="font-mono text-[8px] text-text3 uppercase">On-Chain</span>
            </div>

            <div className="space-y-5">
              {leaderboardLoading ? (
                [1, 2, 3].map(i => (
                  <div key={i} className="h-10 rounded-lg bg-white/5 animate-pulse" />
                ))
              ) : leaderboard.length === 0 ? (
                <p className="font-mono text-[10px] text-text3 text-center py-4">
                  Belum ada data.
                </p>
              ) : (
                leaderboard.map((user, i) => {
                  const isCurrentUser = user.wallet === publicKey?.toBase58()
                  return (
                    <div
                      key={user.wallet}
                      className="flex items-center justify-between"
                      style={isCurrentUser ? { opacity: 1 } : { opacity: 0.7 }}
                    >
                      <div className="flex items-center gap-3">
                        <span className="font-mono text-[11px] text-text3 w-4">
                          #{i + 1}
                        </span>
                        <div className="flex flex-col">
                          <span className={`font-syne font-bold text-[13px] ${isCurrentUser ? 'text-sol-green' : 'text-text1'}`}>
                            {user.username}
                            {isCurrentUser && (
                              <span className="font-mono text-[8px] text-sol-green ml-1 opacity-60">you</span>
                            )}
                          </span>
                          <span className="font-mono text-[9px] text-text3 uppercase tracking-tighter">
                            {user.skillCount} skill verified
                          </span>
                        </div>
                      </div>
                      <span className="font-mono text-[11px] text-sol-green font-bold">
                        LVL {user.totalLevel}
                      </span>
                    </div>
                  )
                })
              )}
            </div>

            <button className="w-full mt-10 py-3 rounded-xl bg-white/5 border border-white/5 font-mono text-[10px] text-text3 hover:text-text2 hover:border-white/10 transition-all uppercase tracking-widest">
              Full Leaderboard
            </button>
          </div>
        </div>

      </div>
    </div>
  )
}