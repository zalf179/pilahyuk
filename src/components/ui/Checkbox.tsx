import type { InputHTMLAttributes } from 'react'
import { cn } from '../../lib/utils'

type CheckboxProps = InputHTMLAttributes<HTMLInputElement> & {
  label?: string
}

export function Checkbox({ className, label, id, ...props }: CheckboxProps) {
  return (
    <div className="flex items-center gap-3">
      <input
        id={id}
        type="checkbox"
        className={cn(
          'h-4 w-4 rounded-[var(--radius-sm)] border border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] focus-visible:ring-offset-2 transition-all duration-200 hover:border-[var(--color-border)]/80 cursor-pointer',
          className,
        )}
        {...props}
      />
      {label && (
        <label htmlFor={id} className="text-sm text-[var(--color-text)] cursor-pointer select-none">
          {label}
        </label>
      )}
    </div>
  )
}