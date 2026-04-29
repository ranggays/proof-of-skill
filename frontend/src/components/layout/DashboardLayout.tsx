'use client'

import { usePathname } from 'next/navigation'
import Link from 'next/link'
import { User, Trophy, Settings, GraduationCap } from 'lucide-react'

const PROFILE_TABS = [
  {
    href: '/profile',
    label: 'My Portfolio',
    icon: User,
    description: 'Showcase skill on-chain',
  },
  {
    href: '/profile/learning',
    label: 'Learning Path',
    icon: GraduationCap,
    description: 'Tugas & progres belajar',
  },
  {
    href: '/profile/leaderboard',
    label: 'Leaderboard',
    icon: Trophy,
    description: 'Peringkat global',
  },
  {
    href: '/profile/settings',
    label: 'Settings',
    icon: Settings,
    description: 'Update username & bio',
  },
]

export default function ProfileDashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()

  return (
    <div className="min-h-[calc(100vh-56px)] flex bg-bg">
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

      <main className="flex-1 min-w-0 bg-bg2/10 overflow-y-auto">
        {children}
      </main>
    </div>
  )
}