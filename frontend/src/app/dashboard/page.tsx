'use client'

import { Trophy, Clock, BookOpen, ChevronRight } from 'lucide-react'
import { USER_PROFILE, LEARNING_RECORDS } from '@/lib/data'
import Link from 'next/link'

const MOCK_LEADERBOARD = [
  { rank: 1, name: "Rangga Saputra", level: 12 },
  { rank: 2, name: "Budi Solana", level: 10 },
  { rank: 3, name: "Siti Rust", level: 8 },
]

export default function DashboardPage() {
  return (
    <div className="max-w-5xl mx-auto px-6 py-16">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        <div className="lg:col-span-2 space-y-8">
          <div>
            <h1 className="font-syne font-extrabold text-[28px] text-text1 mb-2">DASHBOARD</h1>
            <p className="font-mono text-[11px] text-text3 uppercase">Pantau progres belajar dan status verifikasi Anda</p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="p-6 rounded-2xl bg-white/2 border border-white/5">
              <div className="text-sol-green mb-2"><BookOpen size={20} /></div>
              <div className="text-2xl font-syne font-bold text-text1">2</div>
              <div className="font-mono text-[10px] text-text3 uppercase">Skill Terverifikasi</div>
            </div>
            <div className="p-6 rounded-2xl bg-white/2 border border-white/5">
              <div className="text-sol-purple mb-2"><Clock size={20} /></div>
              <div className="text-2xl font-syne font-bold text-text1">1</div>
              <div className="font-mono text-[10px] text-text3 uppercase">Pending Review</div>
            </div>
          </div>

          <div className="space-y-4">
            <h2 className="font-syne font-bold text-[14px] uppercase tracking-wider text-text2">Aktivitas Terakhir</h2>
            {LEARNING_RECORDS.map(rec => (
              <div key={rec.skill} className="flex items-center justify-between p-4 rounded-xl bg-white/1 border border-white/5 group hover:bg-white/3 transition-all">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-lg bg-sol-green/10 flex items-center justify-center text-sol-green">
                    <Trophy size={16} />
                  </div>
                  <div>
                    <h4 className="font-syne font-bold text-sm text-text1">{rec.skill}</h4>
                    <p className="font-mono text-[10px] text-text3">Level {rec.level} · Verified on Devnet</p>
                  </div>
                </div>
                <Link href="/profile" className="p-2 text-text3 group-hover:text-sol-green transition-colors">
                  <ChevronRight size={18} />
                </Link>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-1">
          <div className="p-6 rounded-3xl bg-sol-purple/[0.03] border border-sol-purple/10">
            <div className="flex items-center gap-2 mb-6 text-sol-purple">
              <Trophy size={18} />
              <h2 className="font-syne font-bold text-[14px] uppercase tracking-wider">Top Learners</h2>
            </div>
            <div className="space-y-4">
              {MOCK_LEADERBOARD.map((user) => (
                <div key={user.rank} className="flex items-center justify-between py-2 border-b border-white/5 last:border-0">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-[12px] text-text3">#{user.rank}</span>
                    <span className="font-syne font-bold text-[13px] text-text1">{user.name}</span>
                  </div>
                  <span className="font-mono text-[11px] text-sol-green">Lvl {user.level}</span>
                </div>
              ))}
            </div>
            <button className="w-full mt-6 py-3 rounded-xl bg-white/5 border border-white/10 font-mono text-[10px] text-text3 hover:text-text2 transition-all uppercase tracking-widest">
              Lihat Semua Peringkat
            </button>
          </div>
        </div>

      </div>
    </div>
  )
}