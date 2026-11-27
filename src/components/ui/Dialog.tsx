import { useEffect, useRef, type ReactNode } from 'react'
import { X } from 'lucide-react'
import { cn } from '../../lib/utils'
import { Button } from './Button'

type DialogProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  title?: string
  children: ReactNode
  className?: string
}

export function Dialog({ open, onOpenChange, title, children, className }: DialogProps) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onOpenChange(false)
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [open, onOpenChange])

  if (!open) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center" role="dialog" aria-modal="true" aria-labelledby="dialog-title">
      <div className="fixed inset-0 bg-[var(--color-bg)]/80" onClick={() => onOpenChange(false)} />
      <div
        ref={ref}
        className={cn(
          'relative bg-[var(--color-surface)] border border-[var(--color-border)]/50 rounded-[var(--radius-lg)] shadow-lg max-h-[90vh] w-[95vw] max-w-2xl overflow-auto p-6 backdrop-blur',
          className,
        )}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between mb-4">
          {title && (
            <h2 id="dialog-title" className="text-lg font-heading font-semibold text-[var(--color-text)]">
              {title}
            </h2>
          )}
          <Button variant="ghost" size="sm" onClick={() => onOpenChange(false)} aria-label="Tutup dialog">
            <X size={18} />
          </Button>
        </div>
        {children}
      </div>
    </div>
  )
}

type ConfirmDialogProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  title: string
  description: string
  onConfirm: () => void
  confirmLabel?: string
  cancelLabel?: string
  loading?: boolean
}

export function ConfirmDialog({ open, onOpenChange, title, description, onConfirm, confirmLabel = 'Hapus', cancelLabel = 'Batal', loading }: ConfirmDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange} title={title}>
      <p className="text-sm text-[var(--color-text-muted)] mb-6">{description}</p>
      <div className="flex justify-end gap-2">
        <Button variant="outline" onClick={() => onOpenChange(false)} disabled={loading}>
          {cancelLabel}
        </Button>
        <Button variant="destructive" onClick={onConfirm} disabled={loading}>
          {confirmLabel}
        </Button>
      </div>
    </Dialog>
  )
}