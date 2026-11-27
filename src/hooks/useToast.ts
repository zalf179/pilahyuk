import { useCallback, useEffect, useState } from 'react'

export type ToastType = 'success' | 'error' | 'info'

export type Toast = {
  id: number
  message: string
  type: ToastType
}

let toastId = 0
const listeners: Array<(toasts: Toast[]) => void> = []
let toasts: Toast[] = []

export function useToast() {
  const [state, setState] = useState<Toast[]>([])

  useEffect(() => {
    listeners.push(setState)

    return () => {
      const idx = listeners.indexOf(setState)
      if (idx > -1) listeners.splice(idx, 1)
    }
  }, [])

  const addToast = useCallback((message: string, type: ToastType = 'info', duration = 3000) => {
    const id = ++toastId
    const newToast = { id, message, type }
    toasts = [...toasts, newToast]
    listeners.forEach((listener) => listener(toasts))
    setTimeout(() => {
      toasts = toasts.filter((t) => t.id !== id)
      listeners.forEach((listener) => listener(toasts))
    }, duration)
    return id
  }, [])

  const removeToast = useCallback((id: number) => {
    toasts = toasts.filter((t) => t.id !== id)
    listeners.forEach((listener) => listener(toasts))
  }, [])

  return { toasts: state, addToast, removeToast }
}

export const toast = {
  success: (message: string) => {
    const id = ++toastId
    const newToast = { id, message, type: 'success' as const }
    toasts = [...toasts, newToast]
    listeners.forEach((listener) => listener(toasts))
    setTimeout(() => {
      toasts = toasts.filter((t) => t.id !== id)
      listeners.forEach((listener) => listener(toasts))
    }, 3000)
  },
  error: (message: string) => {
    const id = ++toastId
    const newToast = { id, message, type: 'error' as const }
    toasts = [...toasts, newToast]
    listeners.forEach((listener) => listener(toasts))
    setTimeout(() => {
      toasts = toasts.filter((t) => t.id !== id)
      listeners.forEach((listener) => listener(toasts))
    }, 3000)
  },
  info: (message: string) => {
    const id = ++toastId
    const newToast = { id, message, type: 'info' as const }
    toasts = [...toasts, newToast]
    listeners.forEach((listener) => listener(toasts))
    setTimeout(() => {
      toasts = toasts.filter((t) => t.id !== id)
      listeners.forEach((listener) => listener(toasts))
    }, 3000)
  },
}
