import { LearningTask } from '@/lib/data';
import { BookOpen, BarChart3, ArrowRight } from 'lucide-react';
import Link from 'next/link';

export function TaskCard({ task, verifiedLevel }: { task: LearningTask, verifiedLevel?: number }) {
  const isVerified = verifiedLevel !== undefined && verifiedLevel > 0;

  return (
    <div 
      className="group relative p-6 transition-all flex flex-col h-full"
      style={{
        background: 'rgba(255,255,255,0.015)',
        border: `1px solid ${isVerified ? 'rgba(20,241,149,0.2)' : 'rgba(255,255,255,0.07)'}`,
        borderRadius: 16,
      }}
    >
      <div className="flex items-center justify-between mb-5">
        <span className="font-mono text-[10px] uppercase tracking-widest px-2 py-1 rounded bg-white/5 text-text3 border border-white/5">
          {task.category}
        </span>
        {isVerified ? (
          <div className="flex items-center gap-1.5 font-mono text-[10px] text-sol-green">
            <BarChart3 size={12} />
            ✓ Lv {verifiedLevel} Verified
          </div>
        ) : (
          <div className="flex items-center gap-1.5 font-mono text-[10px] text-sol-green">
            <BarChart3 size={12} />
            {task.difficulty}
          </div>
        )}
      </div>

      <h3 className="font-syne font-bold text-[18px] text-text1 mb-3 group-hover:text-sol-green transition-colors">
        {task.title}
      </h3>
      
      <p className="text-[13px] text-text2 leading-relaxed mb-8 line-clamp-3 flex-1">
        {task.description}
      </p>

      <div className="flex items-center justify-between pt-5 border-t border-white/5">
        <div className="flex items-center gap-2 text-text3 font-mono text-[11px]">
          <BookOpen size={13} />
          <span>+1 Level Up</span>
        </div>
        
        <Link 
          href={`/task/${task.id}`}
          className="flex items-center gap-2 font-syne font-bold text-[12px] text-text1 group-hover:translate-x-1 transition-transform"
        >
          Mulai Task <ArrowRight size={14} className="text-sol-green" />
        </Link>
      </div>

      <div className="absolute inset-0 rounded-2xl bg-sol-green/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
    </div>
  );
}