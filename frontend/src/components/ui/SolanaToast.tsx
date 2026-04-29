import { Loader2, CheckCircle, XCircle, AlertTriangle, X, ExternalLink } from 'lucide-react'

export type ToastVariant = 'pending' | 'success' | 'error' | 'warn'

interface ToastProps {
  variant: ToastVariant
  message: string
  txHash?: string
  onClose: () => void
}

const CONFIG: Record<ToastVariant, { icon: React.ReactNode; accent: string }> = {
  pending: {
    icon: <Loader2 size={13} className="animate-spin" style={{ color: 'rgba(255,255,255,0.5)' }} />,
    accent: 'rgba(255,255,255,0.12)',
  },
  success: {
    icon: <CheckCircle size={13} style={{ color: '#14F195' }} />,
    accent: '#14F195',
  },
  error: {
    icon: <XCircle size={13} style={{ color: '#FF4D6A' }} />,
    accent: '#FF4D6A',
  },
  warn: {
    icon: <AlertTriangle size={13} style={{ color: '#F5A623' }} />,
    accent: '#F5A623',
  },
}

function TxHashLink({ hash }: { hash: string }) {
  return (
    <a
      href={`https://explorer.solana.com/tx/${hash}?cluster=devnet`}
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-center gap-1 transition-opacity hover:opacity-80"
      style={{ color: '#14F195' }}
    >
      <span className="font-mono text-[10px]">{hash.slice(0, 16)}...{hash.slice(-8)}</span>
      <ExternalLink size={10} />
    </a>
  )
}

export function SolanaToast({ variant, message, txHash, onClose }: ToastProps) {
  const { icon, accent } = CONFIG[variant]

  return (
    <div
      className="fixed bottom-6 right-6 z-50 flex items-start gap-3 px-4 py-3.5 max-w-sm"
      style={{
        background: '#13131E',
        border: '1px solid rgba(255,255,255,0.12)',
        borderLeft: `2px solid ${accent}`,
        borderRadius: 10,
        boxShadow: '0 8px 32px rgba(0,0,0,0.6), 0 2px 8px rgba(0,0,0,0.4)',
      }}
    >
      <span className="mt-0.5 shrink-0">{icon}</span>

      <div className="flex-1 min-w-0">
        <p className="font-mono text-[12px] text-text1 leading-relaxed">{message}</p>
        {txHash && (
          <div className="mt-1">
            <TxHashLink hash={txHash} />
          </div>
        )}
      </div>

      <button
        onClick={onClose}
        className="shrink-0 transition-colors"
        style={{ color: 'rgba(255,255,255,0.25)' }}
        onMouseEnter={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.6)')}
        onMouseLeave={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.25)')}
      >
        <X size={13} />
      </button>
    </div>
  )
}