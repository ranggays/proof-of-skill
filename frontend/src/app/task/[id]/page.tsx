'use client'

import { useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { MOCK_TASKS } from '@/lib/data'
import { Play, Send, Terminal, ArrowLeft } from 'lucide-react'
import Link from 'next/link'
import { useWallet } from '@solana/wallet-adapter-react'
import { SolanaToast } from '@/components/ui/SolanaToast'
import { useToast } from '@/hooks/useToast'  

export default function TaskPage() {
  const { id } = useParams()
  const task = MOCK_TASKS.find(t => t.id === id) || MOCK_TASKS[0]
  const { publicKey } = useWallet()
  
  const [code, setCode] = useState(task.content.initialCode || '')
  const [logs, setLogs] = useState<string[]>([])
  const [isPassed, setIsPassed] = useState(false)
  const [selectedOption, setSelectedOption] = useState<number | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const router = useRouter()
  const { toast, showToast, hideToast } = useToast()

  const runCode = () => {
    setLogs([])
    const oldLog = console.log
    const capturedLogs: string[] = []
    console.log = (...args) => { capturedLogs.push(args.join(' ')); oldLog(...args) }
    try {
      eval(code)
      setLogs(capturedLogs.length ? capturedLogs : ['> Code executed (no output)'])
      const passed = task.content.solutionKeywords?.every(k => code.includes(k))
      if (passed) setIsPassed(true)
    } catch (err: any) {
      setLogs([`Error: ${err.message}`])
    }
    console.log = oldLog
  }

  const handleSubmit = async () => {
    if (!publicKey) {
      showToast('warn', 'Connect wallet dulu sebelum submit.')
      return
    }

    setIsSubmitting(true)

    const submission = {
      id: `sub_${Date.now()}`,
      taskId: task.id,
      userWallet: publicKey.toBase58(),
      skill: task.category,
      level: task.points,
      answer: task.type === 'code' ? code : task.content.options?.[selectedOption!],
      timestamp: Date.now(),
      status: 'pending'
    }

    try {
      const res = await fetch('/api/submissions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(submission),
      })

      if (!res.ok) throw new Error('Gagal mengirim submission')

      showToast('success', 'Submission dikirim ke Mentor!')
      await new Promise(resolve => setTimeout(resolve, 1500))
      router.push('/profile')
    } catch (err: any) {
      showToast('error', `Error: ${err.message}`)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="h-screen flex flex-col bg-bg font-sans pt-14">
      {toast && <SolanaToast {...toast} onClose={hideToast} />}
      <div className="h-14 border-b border-white/5 flex items-center justify-between px-6 bg-bg2/40">
        <div className="flex items-center gap-4">
          <Link href="/tasks"><ArrowLeft size={18} className="text-text3 hover:text-text1" /></Link>
          <span className="font-mono text-[11px] text-sol-green px-2 py-1 rounded bg-sol-green/5 border border-sol-green/10">
            {task.category}
          </span>
          <h1 className="font-syne font-bold text-sm text-text1 uppercase tracking-tight">{task.title}</h1>
        </div>

        <div className="flex gap-3">
          {task.type === 'code' && (
            <button onClick={runCode} className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white/5 border border-white/10 font-mono text-[11px] text-text1 hover:bg-white/10 transition-all">
              <Play size={12} className="text-sol-green" /> Run Code
            </button>
          )}
          <button 
            disabled={(task.type === 'code' ? !isPassed : selectedOption === null) || isSubmitting || !publicKey}
            onClick={handleSubmit}
            className="flex items-center gap-2 px-5 py-2 rounded-lg bg-sol-green font-syne font-bold text-[11px] text-bg disabled:opacity-30 disabled:grayscale transition-all"
          >
            <Send size={12} />
            {isSubmitting ? 'Mengirim...' : 'Submit to Mentor'}
          </button>
        </div>
      </div>

      <div className="flex-1 flex overflow-hidden">
        <div className="w-1/3 p-8 border-r border-white/5 overflow-y-auto">
          <h3 className="font-syne font-bold text-lg mb-4">Instruksi Tugas</h3>
          <p className="text-text2 text-sm leading-relaxed mb-6">{task.description}</p>
          <div className="p-4 rounded-xl bg-white/5 border border-white/5">
            <h4 className="font-mono text-[10px] text-text3 uppercase mb-2">Tips</h4>
            <p className="text-[12px] text-text3 italic">Gunakan console.log() untuk melihat hasil di panel bawah.</p>
          </div>
        </div>

        <div className="flex-1 flex flex-col bg-bg2/20">
          {task.type === 'code' ? (
            <>
              <textarea 
                value={code}
                onChange={(e) => setCode(e.target.value)}
                className="flex-1 p-8 bg-transparent font-mono text-[14px] text-text1 outline-none resize-none leading-relaxed"
                placeholder="Tulis kodemu di sini..."
                spellCheck={false}
              />
              <div className="h-40 border-t border-white/10 bg-black/40 p-5 overflow-y-auto">
                <div className="flex items-center gap-2 mb-3 text-text3">
                  <Terminal size={12} />
                  <span className="font-mono text-[10px] uppercase tracking-widest">Console Output</span>
                </div>
                {logs.map((log, i) => (
                  <div key={i} className="font-mono text-[12px] text-sol-green/80 mb-1">{log}</div>
                ))}
              </div>
            </>
          ) : (
            <div className="flex-1 flex items-center justify-center">
              <div className="max-w-md w-full p-8 space-y-4">
                <h2 className="font-syne font-bold text-center text-xl mb-8">{task.content.question}</h2>
                {task.content.options?.map((opt, i) => (
                  <button
                    key={i}
                    onClick={() => setSelectedOption(i)}
                    className={`w-full p-4 rounded-xl border text-left transition-all ${
                      selectedOption === i ? 'border-sol-green bg-sol-green/10 text-sol-green' : 'border-white/10 bg-white/5 text-text2 hover:bg-white/10'
                    }`}
                  >
                    <span className="font-mono text-sm">{opt}</span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}