'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, X, Hash, User } from 'lucide-react'
import { NAV_LINKS, MOBILE_LINKS } from '@/lib/data'
import WalletButton from '../ui/WalletButton'
import { useWallet } from '@solana/wallet-adapter-react'

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const { publicKey } = useWallet();

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50"
      style={{
        background: 'rgba(8,8,14,0.85)',
        backdropFilter: 'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
        borderBottom: '1px solid rgba(255,255,255,0.07)',
      }}
    >
      <div className="max-w-6xl mx-auto px-6 h-14 flex items-center justify-between relative">

        <Link href="/" className="flex items-center gap-3 group">
          <span
            className="w-5 h-5 rounded flex items-center justify-center shrink-0"
            style={{ background: '#14F195' }}
            aria-hidden
          >
            <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
              <path d="M2 8 L5 2 L8 8" stroke="#08080E" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>

          <span className="flex items-baseline gap-0.75">
            <span
              className="font-syne font-extrabold text-[14px] tracking-tight text-text1 leading-none"
            >
              Proof
            </span>
            <span
              className="font-syne font-light text-[14px] tracking-tight leading-none"
              style={{ color: 'rgba(255,255,255,0.4)' }}
            >
            </span>
          </span>
        </Link>

        <div className="hidden md:flex items-center gap-1 absolute left-1/2 -translate-x-1/2">
          {NAV_LINKS.map(({ href, label }) => {
            const isActive = pathname === href || pathname.startsWith(href + '/')
            return (
              <Link
                key={href}
                href={href}
                className="px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider rounded-md transition-all"
                style={{
                  color: isActive ? '#14F195' : 'rgba(255,255,255,0.35)',
                  background: isActive ? 'rgba(255,255,255,0.04)' : 'transparent',
                }}
              >
                {label}
              </Link>
            )
          })}
        </div>

        <div className="flex items-center gap-2">
        
          {publicKey && (
            <Link 
            href="/profile" 
            className="p-1.5 rounded-md transition-all flex items-center justify-center"
            style={{ 
                background: pathname === '/profile' ? 'rgba(20,241,149,0.1)' : 'transparent',
                color: pathname === '/profile' ? '#14F195' : 'rgba(255,255,255,0.4)',
                border: pathname === '/profile' ? '1px solid rgba(20,241,149,0.2)' : '1px solid transparent'
             }}
             title="Lihat Profil On-Chain"
             >
             <User size={18} />
                </Link>
            )}

          <WalletButton />

          <button
            className="md:hidden p-1.5 rounded transition-colors"
            style={{ color: 'rgba(255,255,255,0.4)' }}
            onClick={() => setMobileOpen(prev => !prev)}
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div
          className="md:hidden flex flex-col bg-bg border-b border-white/5 animate-in fade-in slide-in-from-top-2"
        >
          {publicKey && (
            <Link
                href="/profile"
                onClick={() => setMobileOpen(false)}
                className="px-6 py-4 font-mono text-[11px] uppercase tracking-widest border-b border-white/5 flex items-center gap-3"
                style={{ color: pathname === '/profile' ? '#14F195' : 'rgba(255,255,255,0.35)' }}
            >
                <User size={14} /> Profil Saya
            </Link>
            )}

          {MOBILE_LINKS.map(({ href, label }) => {
            const isActive = pathname === href
            return (
              <Link
                key={href}
                href={href}
                onClick={() => setMobileOpen(false)}
                className="px-6 py-4 font-mono text-[11px] uppercase tracking-widest border-b border-white/5 last:border-none"
                style={{
                  color: isActive ? '#14F195' : 'rgba(255,255,255,0.35)',
                }}
              >
                {label}
              </Link>
            )
          })}
        </div>
      )}
    </nav>
  )
}