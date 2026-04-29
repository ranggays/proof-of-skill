import Link from 'next/link'
import { Connection } from '@solana/web3.js'
import { ArrowUpRight, ShieldCheck, Zap, UserCircle, ArrowRight } from 'lucide-react'
import { SkillCard } from '@/components/ui/SkillCard'
import { TaskCard } from '@/components/ui/TaskCard'
import { fetchRecentLearningRecords, fetchPlatformStats } from '@/lib/'
import { CONTRACT_ADDRESS, MOCK_TASKS } from '@/lib/data'
import { RPC_ENDPOINT } from '@/lib/'

async function getLandingData() {
  const connection = new Connection(RPC_ENDPOINT, 'confirmed')

  const [stats, recentRecords] = await Promise.allSettled([
    fetchPlatformStats(connection),
    fetchRecentLearningRecords(connection, 6),
  ])

  return {
    stats: stats.status === 'fulfilled'
      ? stats.value
      : { totalVerifiedSkills: 0, totalMentors: 0, totalProofHashes: 0 },

    recentRecords: recentRecords.status === 'fulfilled'
      ? recentRecords.value
      : [],
  }
}

export default async function LandingPage() {
  const { stats, recentRecords } = await getLandingData()

  const statStrip = [
    {
      label: 'Verified Skills',
      val: stats.totalVerifiedSkills > 0 ? `${stats.totalVerifiedSkills}` : '—',
      color: 'var(--sol-green)',
    },
    {
      label: 'Active Mentors',
      val: stats.totalMentors > 0 ? `${stats.totalMentors}` : '—',
      color: 'var(--text)',
    },
    {
      label: 'Proof Hashes',
      val: stats.totalProofHashes > 0 ? `${stats.totalProofHashes}` : '—',
      color: 'var(--text)',
    },
    {
      label: 'Integrity Rate',
      val: '100%',
      color: 'var(--sol-green)',
    },
  ]

  return (
    <div className="min-h-screen bg-bg grid-dots">
      <div className="relative z-10">

        <section className="max-w-5xl mx-auto px-6 pt-20 pb-20">
          <div
            className="inline-flex items-center gap-2 mb-12 px-3 py-1.5 rounded-full"
            style={{ border: '1px solid rgba(20,241,149,0.15)', background: 'rgba(20,241,149,0.05)' }}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-sol-green" />
            <span className="font-mono text-[11px] text-sol-green">Solana Devnet · Live</span>
          </div>

          <h1
            className="font-syne font-extrabold text-text1 leading-[1.05] tracking-tight mb-8"
            style={{ fontSize: 'clamp(40px, 7vw, 72px)' }}
          >
            Bangun Portofolio<br />
            <span className="text-grad">Tanpa Manipulasi.</span>
          </h1>

          <p className="text-text2 text-[17px] leading-relaxed mb-12 max-w-135">
            Proof memvalidasi kompetensi Anda melalui mentor ahli dan menguncinya di
            blockchain Solana. Bukan sekadar CV, ini adalah bukti nyata yang tidak bisa
            dipalsukan.
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <Link
              href="/profile/create"
              className="px-6 py-3 bg-sol-green text-bg font-syne font-bold text-[13px] rounded-lg flex items-center gap-2 hover:opacity-90 transition-all"
            >
              Mulai Belajar <ArrowUpRight size={14} />
            </Link>
            <Link
              href="/tasks"
              className="px-6 py-3 border border-white/10 text-text2 font-syne font-bold text-[13px] rounded-lg hover:text-text1 transition-all"
            >
              Eksplorasi Skill
            </Link>
          </div>
        </section>

        <div className="border-y border-white/5 bg-bg2/50 backdrop-blur-sm">
          <div className="max-w-5xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 border-l border-white/5">
            {statStrip.map((s) => (
              <div key={s.label} className="px-8 py-10 border-r border-white/5">
                <div
                  className="font-syne font-extrabold text-[28px] leading-none mb-2"
                  style={{ color: s.color }}
                >
                  {s.val}
                </div>
                <div className="font-mono text-[10px] uppercase tracking-tighter text-text3">
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        <section className="max-w-5xl mx-auto px-6 py-20">
          <div className="flex items-baseline justify-between mb-12">
            <div>
              <h2 className="font-syne font-bold text-[24px] text-text1 mb-2">
                Kurikulum Terbuka
              </h2>
              <p className="font-mono text-[11px] text-text3 uppercase tracking-wider">
                Pilih modul, kerjakan tugas, dan raih verifikasi on-chain.
              </p>
            </div>
            <Link
              href="/tasks"
              className="hidden sm:flex items-center gap-1.5 font-mono text-[11px] text-text3 hover:text-text2 transition-colors"
            >
              Lihat semua modul <ArrowRight size={11} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {MOCK_TASKS.map((task) => (
              <TaskCard key={task.id} task={task} />
            ))}
          </div>
        </section>

        <section className="max-w-5xl mx-auto px-6 py-24">
          <div className="flex items-end justify-between mb-12">
            <div>
              <h2 className="font-syne font-bold text-[22px] text-text1 mb-2">
                Aktivitas Terkini
              </h2>
              <p className="font-mono text-[11px] text-text3">
                Sertifikasi yang baru saja divalidasi oleh mentor di on-chain.
              </p>
            </div>
          </div>

          {recentRecords.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {recentRecords.map(({ pubkey, account }: any) => (
                <SkillCard key={pubkey.toBase58()} record={account} />
              ))}
            </div>
          ) : (
            <div
              className="py-20 text-center rounded-xl"
              style={{ border: '1px dashed rgba(255,255,255,0.08)' }}
            >
              <p className="font-syne font-bold text-[15px] text-text2 mb-1">
                Belum ada aktivitas
              </p>
              <p className="font-mono text-[12px] text-text3">
                Jadilah yang pertama mendapatkan verifikasi on-chain.
              </p>
            </div>
          )}
        </section>

        <section className="border-t border-white/5 bg-bg2/30">
          <div className="max-w-5xl mx-auto px-6 py-24">
            <h2 className="font-syne font-bold text-[22px] text-text1 mb-16 text-center">
              Arsitektur Validasi
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              {[
                {
                  icon: <UserCircle className="text-sol-purple" />,
                  title: '1. On-Chain Identity',
                  desc: 'User membuat UserProfile PDA. Identitas dan bio tersimpan permanen sebagai jangkar reputasi.',
                },
                {
                  icon: <Zap className="text-sol-green" />,
                  title: '2. Expert Verification',
                  desc: 'Mentor dengan spesialisasi yang cocok melakukan audit tugas dan melakukan sign transaksi Level-Up.',
                },
                {
                  icon: <ShieldCheck className="text-sol-cyan" />,
                  title: '3. Immutable Record',
                  desc: 'LearningRecord diperbarui dengan proof_hash. Siapapun bisa melakukan audit publik lewat Explorer.',
                },
              ].map((step, i) => (
                <div key={i} className="text-center flex flex-col items-center">
                  <div className="mb-6 p-4 rounded-2xl bg-white/5 border border-white/10">
                    {step.icon}
                  </div>
                  <h3 className="font-syne font-bold text-[16px] text-text1 mb-3">
                    {step.title}
                  </h3>
                  <p className="text-text3 text-[13px] leading-relaxed px-4">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <footer className="max-w-5xl mx-auto px-6 py-10 flex justify-between items-center border-t border-white/5">
          <div className="font-syne font-extrabold text-[14px] tracking-tighter">
            Proof{' '}
            <span className="text-text3 font-normal ml-2">© 2026</span>
          </div>
          <div className="font-mono text-[10px] text-text3">
            Program ID: {CONTRACT_ADDRESS.slice(0, 8)}...
          </div>
        </footer>

      </div>
    </div>
  )
}
