'use client'

import { useParams } from 'next/navigation'
import { USER_PROFILE, LEARNING_RECORDS } from '@/lib/data'
import { ExternalLink, Globe, BadgeCheck } from 'lucide-react'

export default function PublicProfilePage() {
  const { address } = useParams()

  return (
    <div className="max-w-2xl mx-auto px-6 py-16">
      <div className="flex justify-center mb-12">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10">
          <Globe size={12} className="text-text3" />
          <span className="font-mono text-[10px] text-text3 uppercase tracking-widest">Public Portfolio View</span>
        </div>
      </div>

      <div className="relative group">
        <div className="absolute -inset-1 bg-grad opacity-10 blur-2xl group-hover:opacity-20 transition-opacity" />
        
        <div className="relative bg-bg border border-white/10 rounded-4xl p-8 md:p-12">
          <div className="text-center mb-10">
            <div className="w-24 h-24 rounded-3xl bg-white/5 border border-white/10 flex items-center justify-center mx-auto mb-6">
               <span className="font-syne font-black text-3xl text-grad">
                 {USER_PROFILE.username.charAt(0)}
               </span>
            </div>
            <h1 className="font-syne font-extrabold text-[28px] text-text1 mb-2 flex items-center justify-center gap-2">
              {USER_PROFILE.username}
              <BadgeCheck size={20} className="text-sol-green" />
            </h1>
            <p className="text-text2 text-[15px] max-w-sm mx-auto mb-6">
              {USER_PROFILE.bio}
            </p>
            <code className="text-[11px] text-text3 bg-white/5 px-3 py-1.5 rounded-lg border border-white/5">
              {address}
            </code>
          </div>

          <div className="space-y-4 pt-10 border-t border-white/5">
            <h3 className="font-mono text-[11px] text-text3 uppercase tracking-[0.3em] mb-6 text-center">
              Verified Achievements
            </h3>
            {/* {LEARNING_RECORDS.map(record => (
              <RecordCard key={record.skill} record={record} />
            ))} */}
          </div>
        </div>
      </div>

      <div className="mt-12 text-center">
        <a 
          href={`https://explorer.solana.com/address/${address}?cluster=devnet`}
          target="_blank"
          className="font-mono text-[11px] text-text3 hover:text-sol-green flex items-center justify-center gap-2 transition-colors"
        >
          Verify Transaction History <ExternalLink size={12} />
        </a>
      </div>
    </div>
  )
}