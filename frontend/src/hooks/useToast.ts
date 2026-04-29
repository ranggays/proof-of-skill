import { useState, useCallback } from 'react'
import type { ToastVariant } from '@/components/ui/SolanaToast'

interface ToastState {
  variant: ToastVariant
  message: string
  txHash?: string
}

export function useToast(duration = 4000) {
  const [toast, setToast] = useState<ToastState | null>(null)

  const showToast = useCallback((
    variant: ToastVariant,
    message: string,
    txHash?: string
  ) => {
    setToast({ variant, message, txHash })
    if (variant !== 'pending') {
      setTimeout(() => setToast(null), duration)
    }
  }, [duration])

  const hideToast = useCallback(() => setToast(null), [])

  return { toast, showToast, hideToast }
}