'use client'
import { Save } from 'lucide-react'

export default function SettingsPage() {
  return (
    <div className="p-8 md:p-12 max-w-xl">
      <h2 className="font-syne font-bold text-xl mb-8 uppercase">Account Settings</h2>
      <div className="space-y-6">
        <div className="space-y-2">
          <label className="font-mono text-[10px] text-text3 uppercase">Display Name</label>
          <input type="text" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 font-mono text-sm outline-none focus:border-sol-green/30" placeholder="Rangga Saputra" />
        </div>
        <div className="space-y-2">
          <label className="font-mono text-[10px] text-text3 uppercase">Bio</label>
          <textarea className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm outline-none focus:border-sol-green/30" rows={4} placeholder="Tell us about your journey..." />
        </div>
        <button className="flex items-center gap-2 px-6 py-3 bg-sol-green text-bg font-syne font-bold text-xs rounded-xl hover:opacity-90 transition-all">
          <Save size={14} /> Update Profile (On-Chain)
        </button>
      </div>
    </div>
  )
}