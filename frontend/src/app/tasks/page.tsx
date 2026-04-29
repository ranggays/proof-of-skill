'use client'

import { useState } from 'react'
import { TaskCard } from '@/components/ui/TaskCard'
import { Search, ChevronDown, Filter } from 'lucide-react'
import { MOCK_TASKS, LearningTask } from '@/lib/data'
import { useWallet } from '@solana/wallet-adapter-react'
import { useUserRecords } from '@/hooks/useUserRecords'

const CATEGORIES = ['Semua', 'Rust', 'Solana', 'JavaScript', 'Smart Contract']
const DIFFICULTY_OPTIONS = ['Semua Level', 'Beginner', 'Intermediate', 'Advanced']
const SORT_OPTIONS = ['Terbaru', 'Point Terbanyak']

export default function ExploreTasksPage() {
  const { publicKey } = useWallet()

  const { getRecordForSkill, isLoading: recordsLoading } = useUserRecords(
    publicKey?.toBase58() ?? null
  )

  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('Semua')
  const [difficulty, setDifficulty] = useState('Semua Level')
  const [sort, setSort] = useState('Terbaru')
  const [page, setPage] = useState(1)
  const PER_PAGE = 6

  const filtered = MOCK_TASKS
    .filter((t: LearningTask) => {
      const matchSearch =
        t.title.toLowerCase().includes(search.toLowerCase()) ||
        t.description.toLowerCase().includes(search.toLowerCase())
      const matchCat = category === 'Semua' || t.category === category
      const matchDiff = difficulty === 'Semua Level' || t.difficulty === difficulty
      return matchSearch && matchCat && matchDiff
    })
    .sort((a: LearningTask, b: LearningTask) => {
      if (sort === 'Point Terbanyak') return b.points - a.points
      return 0
    })

  const paginated = filtered.slice(0, page * PER_PAGE)
  const hasMore = paginated.length < filtered.length

  return (
    <div className="max-w-5xl mx-auto px-6 py-16">

      <div className="mb-12">
        <h1 className="font-syne font-extrabold text-[32px] text-text1 leading-tight mb-2 uppercase tracking-tight">
          Eksplorasi <span className="text-sol-green">Modul</span>
        </h1>
        <p className="font-mono text-[12px] text-text3 uppercase tracking-widest">
          Pilar 3: Learning Lifecycle · Pilih tugas dan buktikan kemampuanmu
        </p>
      </div>

      {publicKey ? (
        <div
          className="mb-8 flex items-center gap-2 px-4 py-2.5 rounded-xl w-fit"
          style={{ background: 'rgba(20,241,149,0.05)', border: '1px solid rgba(20,241,149,0.12)' }}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-sol-green" />
          <span className="font-mono text-[10px] text-sol-green">
            {recordsLoading
              ? 'Memuat progress on-chain...'
              : 'Progress on-chain termuat · Badge aktif di setiap kartu'}
          </span>
        </div>
      ) : (
        <div
          className="mb-8 flex items-center gap-2 px-4 py-2.5 rounded-xl w-fit"
          style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.07)' }}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-text3" />
          <span className="font-mono text-[10px] text-text3">
            Connect wallet untuk melihat progress on-chain kamu
          </span>
        </div>
      )}

      <div className="mb-10 space-y-6">
        <div className="relative max-w-md group">
          <Search
            size={14}
            className="absolute left-4 top-1/2 -translate-y-1/2 transition-colors group-focus-within:text-sol-green"
            style={{ color: 'rgba(255,255,255,0.2)' }}
          />
          <input
            type="text"
            value={search}
            onChange={(e) => { setSearch(e.target.value); setPage(1) }}
            placeholder="Cari modul (misal: Rust, PDA...)"
            className="w-full pl-11 pr-4 py-3 font-mono text-[12px] text-text1 placeholder:text-text3 rounded-xl focus:outline-none transition-all"
            style={{
              background: 'rgba(255,255,255,0.02)',
              border: '1px solid rgba(255,255,255,0.08)',
            }}
            onFocus={(e) => (e.currentTarget.style.borderColor = 'rgba(20,241,149,0.3)')}
            onBlur={(e) => (e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)')}
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-6 pt-2">
          <div className="flex flex-wrap gap-1.5">
            {CATEGORIES.map((cat) => {
              const isActive = category === cat
              return (
                <button
                  key={cat}
                  onClick={() => { setCategory(cat); setPage(1) }}
                  className="px-4 py-1.5 font-mono text-[10px] uppercase tracking-wider rounded-full transition-all border"
                  style={{
                    color: isActive ? '#14F195' : 'rgba(255,255,255,0.3)',
                    background: isActive ? 'rgba(20,241,149,0.05)' : 'transparent',
                    borderColor: isActive ? 'rgba(20,241,149,0.2)' : 'transparent',
                  }}
                >
                  {cat}
                </button>
              )
            })}
          </div>

          <div className="flex gap-3">
            {[
              { value: difficulty, options: DIFFICULTY_OPTIONS, onChange: (v: string) => { setDifficulty(v); setPage(1) } },
              { value: sort, options: SORT_OPTIONS, onChange: (v: string) => setSort(v) },
            ].map(({ value, options, onChange }, i) => (
              <div key={i} className="relative">
                <select
                  value={value}
                  onChange={(e) => onChange(e.target.value)}
                  className="appearance-none font-mono text-[10px] uppercase tracking-widest rounded-lg px-4 py-2 pr-9 focus:outline-none cursor-pointer"
                  style={{
                    background: 'rgba(255,255,255,0.03)',
                    border: '1px solid rgba(255,255,255,0.08)',
                    color: 'rgba(255,255,255,0.5)',
                  }}
                >
                  {options.map((o) => <option key={o} className="bg-bg">{o}</option>)}
                </select>
                <ChevronDown size={12} className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-text3" />
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between mb-8 border-b border-white/5 pb-4">
        <span className="font-mono text-[11px] text-text3 uppercase tracking-widest">
          {filtered.length} Modul Tersedia
        </span>
        {recordsLoading && (
          <span className="font-mono text-[10px] text-text3 animate-pulse">
            Memuat progress...
          </span>
        )}
      </div>

      {filtered.length === 0 ? (
        <div className="py-32 text-center rounded-3xl border border-dashed border-white/10">
          <Filter size={32} className="mx-auto mb-4 text-text3 opacity-20" />
          <p className="font-syne font-bold text-text2 mb-1">Modul tidak ditemukan</p>
          <p className="font-mono text-[12px] text-text3 mb-6">Coba reset filter untuk melihat semua kurikulum.</p>
          <button
            onClick={() => { setSearch(''); setCategory('Semua'); setDifficulty('Semua Level') }}
            className="px-6 py-2 bg-white/5 hover:bg-white/10 rounded-full font-mono text-[11px] text-sol-green transition-all"
          >
            Reset Semua Filter
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {paginated.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              verifiedLevel={getRecordForSkill(task.category)?.level}
            />
          ))}
        </div>
      )}

      {hasMore && (
        <div className="mt-16 text-center">
          <button
            onClick={() => setPage((p) => p + 1)}
            className="group font-mono text-[11px] uppercase tracking-[0.2em] text-text3 hover:text-sol-green transition-all"
          >
            Tampilkan Lebih Banyak{' '}
            <span className="inline-block group-hover:translate-y-1 transition-transform">↓</span>
          </button>
        </div>
      )}
    </div>
  )
}