'use client'

import { useEffect, useState } from 'react'
import { usePathname, useRouter } from 'next/navigation'
import Link from 'next/link'
import { LayoutDashboard, User, Trophy, Settings, GraduationCap } from 'lucide-react'
import { useWallet, useConnection } from '@solana/wallet-adapter-react'
import { fetchUserProfile } from '@/lib/'

const PROFILE_TABS = [
  { href: '/profile', label: 'Overview', icon: LayoutDashboard, description: 'Statistik & Ranking' },
  { href: '/profile/portfolio', label: 'Portfolio', icon: User, description: 'Profil publik Anda' },
  { href: '/profile/learning', label: 'Progress', icon: GraduationCap, description: 'Riwayat tugas' },
  { href: '/profile/settings', label: 'Settings', icon: Settings, description: 'Update data on-chain' },
]

export default function ProfileDashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const router = useRouter()
  const { publicKey, connected } = useWallet()
  const { connection } = useConnection()
  const [checking, setChecking] = useState(true)

  const isSetupPage = pathname === '/profile/setup'

  useEffect(() => {
    if (!connected) {
      setChecking(false)
      return
    }

    if (!publicKey) return

    if (isSetupPage) {
      setChecking(false)
      return
    }

    fetchUserProfile(connection, publicKey)
      .then((profile: any) => {
        if (!profile) router.replace('/profile/setup')
      })
      .catch(() => router.replace('/profile/setup'))
      .finally(() => setChecking(false))
  }, [publicKey, connected, isSetupPage])

  if (!connected) {
    return (
      <div className="min-h-[calc(100vh-56px)] flex items-center justify-center">
        <div className="text-center space-y-3">
          <p className="font-syne font-bold text-text1 text-lg">Connect wallet dulu</p>
          <p className="font-mono text-[11px] text-text3">
            Kamu perlu connect Phantom untuk mengakses halaman ini.
          </p>
        </div>
      </div>
    )
  }

  if (checking) {
    return (
      <div className="min-h-[calc(100vh-56px)] flex items-center justify-center">
        <div className="flex items-center gap-3">
          <span className="w-2 h-2 rounded-full bg-sol-green animate-pulse" />
          <span className="font-mono text-[11px] text-text3">Memeriksa identitas on-chain...</span>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-[calc(100vh-56px)] flex bg-bg">
      {!isSetupPage && (
        <aside className="w-60 shrink-0 flex flex-col py-8 border-r border-white/5 sticky top-14 h-[calc(100vh-56px)] bg-bg">
          <div className="px-6 mb-6">
            <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-text3">User Dashboard</span>
          </div>

          <nav className="flex flex-col gap-1 px-3">
            {PROFILE_TABS.map(tab => {
              const isActive = pathname === tab.href
              const Icon = tab.icon
              return (
                <Link
                  key={tab.href}
                  href={tab.href}
                  className="flex items-center gap-3 px-4 py-3 rounded-xl transition-all group"
                  style={{
                    background: isActive ? 'rgba(20,241,149,0.04)' : 'transparent',
                    border: `1px solid ${isActive ? 'rgba(20,241,149,0.1)' : 'transparent'}`,
                  }}
                >
                  <Icon size={14} style={{ color: isActive ? '#14F195' : 'rgba(255,255,255,0.2)' }} />
                  <div>
                    <div className="font-syne font-bold text-[12px]" style={{ color: isActive ? '#F0EFF8' : 'rgba(255,255,255,0.35)' }}>
                      {tab.label}
                    </div>
                    <div className="font-mono text-[8px] text-text3 opacity-50 mt-0.5 truncate uppercase">
                      {tab.description}
                    </div>
                  </div>
                </Link>
              )
            })}
          </nav>

          <div className="mt-auto px-6 pt-4 border-t border-white/5 font-mono text-[9px] text-text3">
            Status: <span className="text-sol-green">Active Learner</span>
          </div>
        </aside>
      )}

      <main className="flex-1 min-w-0 bg-bg2/10 overflow-y-auto">
        <div className="max-w-4xl mx-auto px-6 py-10 md:px-12 md:py-16">
          {children}
        </div>
      </main>
    </div>
  )
}