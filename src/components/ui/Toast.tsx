import { CheckCircle2, XCircle, Info } from 'lucide-react'
import { useToast } from '../../hooks/useToast'
import { cn } from '../../lib/utils'

export function Toaster() {
  const { toasts, removeToast } = useToast()

  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-2 w-[calc(100vw-2rem)] max-w-sm">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className={cn(
            'flex items-start gap-3 p-4 rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] shadow-md transition-all duration-200',
            toast.type === 'success' && 'border-[var(--color-organic)] bg-[var(--color-organic)]/5',
            toast.type === 'error' && 'border-[var(--color-b3)] bg-[var(--color-b3)]/5',
            toast.type === 'info' && 'border-[var(--color-accent)] bg-[var(--color-accent)]/5',
          )}
        >
          {toast.type === 'success' && <CheckCircle2 size={18} className="text-[var(--color-organic)] mt-0.5 flex-shrink-0" />}
          {toast.type === 'error' && <XCircle size={18} className="text-[var(--color-b3)] mt-0.5 flex-shrink-0" />}
          {toast.type === 'info' && <Info size={18} className="text-[var(--color-accent)] mt-0.5 flex-shrink-0" />}
          <div className="flex-1 space-y-0.5">
            <p className="text-sm font-medium text-[var(--color-text)]">{toast.message}</p>
          </div>
          <button
            onClick={() => removeToast(toast.id)}
            className="text-[var(--color-text-muted)] hover:text-[var(--color-text)] cursor-pointer transition-colors duration-200 flex-shrink-0"
            aria-label="Tutup notifikasi"
          >
            <XCircle size={16} />
          </button>
        </div>
      ))}
    </div>
  )
}