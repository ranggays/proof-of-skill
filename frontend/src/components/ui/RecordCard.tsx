import { type LearningRecordAccount } from '@/lib/'
import { CheckCircle, Award } from 'lucide-react'

export function RecordCard({ record }: { record: LearningRecordAccount }) {
  return (
    <div className="flex items-center justify-between p-4 rounded-xl bg-white/2 border border-white/5 group hover:border-sol-green/20 transition-all">
      <div className="flex items-center gap-4">
        <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center text-sol-green group-hover:bg-sol-green/10 transition-colors">
          <Award size={18} />
        </div>
        <div>
          <h4 className="font-syne font-bold text-[14px] text-text1">{record.skill}</h4>
          <p className="font-mono text-[10px] text-text3 tracking-tighter">
            Hash: {record.proofHash.slice(0, 16)}...
          </p>
        </div>
      </div>
      
      <div className="text-right">
        <div className="font-syne font-black text-[16px] text-sol-green">Lvl {record.level}</div>
        <div className="flex items-center justify-end gap-1 text-[9px] font-mono text-text3 uppercase italic">
          <CheckCircle size={10} className="text-sol-green" /> Verified
        </div>
      </div>
    </div>
  )
}