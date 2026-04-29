'use client'

import { useWallet } from '@solana/wallet-adapter-react'
import { useWalletModal } from '@solana/wallet-adapter-react-ui'
import { Copy, LogOut } from 'lucide-react'
import { useState } from 'react'

export default function WalletButton() {
  const { publicKey, disconnect } = useWallet()
  const { setVisible } = useWalletModal()
  const [copied, setCopied] = useState(false)

  const address = publicKey?.toBase58()

  const handleCopy = () => {
    if (!address) return
    navigator.clipboard.writeText(address)
    setCopied(true)
    setTimeout(() => setCopied(false), 1200)
  }

  if (!publicKey) {
    return (
      <button
        onClick={() => setVisible(true)}
        className="px-3 py-1.5 text-[13px] border border-sol-green rounded-md 
        hover:bg-sol-green/10 transition-all font-medium"
      >
        Hubungkan Dompet
      </button>
    )
  }

  return (
    <div className="flex items-center gap-2 bg-bg4 border border-white/10 px-3 py-1.5 rounded-md">
      <span className="font-mono text-[12px] text-sol-green">
        {address!.slice(0, 4)}...{address!.slice(-4)}
      </span>

      <button
        onClick={handleCopy}
        className="text-text3 hover:text-text1"
      >
        <Copy size={13} />
      </button>

      <button
        onClick={disconnect}
        className="text-text3 hover:text-danger"
      >
        <LogOut size={13} />
      </button>
    </div>
  )
}