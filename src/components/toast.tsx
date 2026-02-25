'use client'

import { useEffect, useState } from 'react'
import { X } from 'lucide-react'

interface Toast {
  id: number
  message: string
  type: 'success' | 'error'
}

export function ToastContainer() {
  const [toasts, setToasts] = useState<Toast[]>([])

  useEffect(() => {
    const handleToast = (e: Event) => {
      const customEvent = e as CustomEvent<Toast>
      setToasts((prev) => [...prev, customEvent.detail])
      setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== customEvent.detail.id))
      }, 3000)
    }

    window.addEventListener('toast' as string, handleToast as EventListener)
    return () => window.removeEventListener('toast' as string, handleToast as EventListener)
  }, [])

  return (
    <div className="fixed bottom-4 right-4 z-50 space-y-2">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className={`flex items-center gap-2 px-4 py-3 rounded-lg shadow-lg min-w-[300px] ${
            toast.type === 'success' ? 'bg-green-600 text-white' : 'bg-red-600 text-white'
          }`}
        >
          <span className="flex-1">{toast.message}</span>
          <button onClick={() => setToasts((prev) => prev.filter((t) => t.id !== toast.id))}>
            <X className="w-4 h-4" />
          </button>
        </div>
      ))}
    </div>
  )
}

let toastId = 0

export function showToast(message: string, type: 'success' | 'error') {
  const toast = { id: ++toastId, message, type }
  window.dispatchEvent(new CustomEvent('toast', { detail: toast }))
}
