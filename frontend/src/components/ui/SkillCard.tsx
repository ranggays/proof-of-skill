import { LearningRecord } from '@/lib/data';
import { CheckCircle2, Terminal } from 'lucide-react';

export function SkillCard({ record }: { record: LearningRecord }) {
  const truncateHash = (hash: string) => `${hash.slice(0, 10)}...${hash.slice(-4)}`;

  return (
    <div 
      className="group relative overflow-hidden transition-all p-5"
      style={{
        background: 'rgba(255,255,255,0.015)',
        border: '1px solid rgba(255,255,255,0.07)',
        borderRadius: 12,
      }}
    >
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-md bg-sol-green/10 text-sol-green">
            <Terminal size={14} />
          </div>
          <span className="font-mono text-[10px] uppercase tracking-widest text-text3">
            Skill Verified
          </span>
        </div>
        <span className="font-syne font-bold text-[11px] text-sol-green px-2 py-0.5 rounded-full bg-sol-green/5 border border-sol-green/10">
          Lvl {record.level}
        </span>
      </div>

      <h3 className="font-syne font-bold text-[16px] text-text1 mb-1 capitalize">
        {record.skill}
      </h3>
      
      <div className="flex items-center gap-1.5 mb-5 text-[11px] text-text3 font-mono">
        <CheckCircle2 size={11} className="text-sol-green" />
        Proof: {truncateHash(record.proofHash || record.proofHash)}
      </div>

      <div className="flex gap-1 mb-6">
        {[1, 2, 3, 4, 5].map((step) => (
          <div 
            key={step}
            className="h-1 flex-1 rounded-full"
            style={{ 
              background: step <= record.level ? 'var(--sol-green)' : 'var(--bg4)',
              opacity: step <= record.level ? 0.8 : 0.2
            }}
          />
        ))}
      </div>

      <div className="flex items-center justify-between pt-3 border-t border-white/5">
        <span className="font-mono text-[9px] text-text3">Verifier:</span>
        <span className="font-mono text-[9px] text-text2">
          {record.verifier.toString().slice(0, 6)}...{record.verifier.toString().slice(-4)}
        </span>
      </div>

      <div className="absolute bottom-0 left-0 h-px w-0 group-hover:w-full transition-all duration-500 bg-sol-green/40" />
    </div>
  );
}