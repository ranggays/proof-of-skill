import type { Metadata } from 'next'
import './globals.css'
import SolanaWalletProvider from '@/lib/WalletProvider'
import { Navbar } from '@/components/layout/Navbar'

import { Syne, JetBrains_Mono, Instrument_Sans } from 'next/font/google'

const syne = Syne({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-syne',
})

const mono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-mono',
})

const instrument = Instrument_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-instrument',
})

export const metadata: Metadata = {
  title: 'Proof of Skill Protocol',
  description: 'Validasi kompetensi profesional Anda secara on-chain di jaringan Solana.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="id"
      suppressHydrationWarning
      className={`${syne.variable} ${mono.variable} ${instrument.variable}`}
    >
      <body suppressHydrationWarning className="bg-bg text-text1 font-sans antialiased selection:bg-sol-green/30 selection:text-sol-green">
        <SolanaWalletProvider>
          <Navbar />
          
          <main className="relative pt-14 min-h-screen">
            <div className="noise-overlay" />
            
            <div className="relative z-10">
              {children}
            </div>
          </main>
        </SolanaWalletProvider>
      </body>
    </html>
  )
}