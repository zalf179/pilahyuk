import type { ReactNode } from 'react'
import { cn } from '../../lib/utils'

type TableProps = {
  children: ReactNode
  className?: string
}

export function Table({ children, className }: TableProps) {
  return (
    <div className="overflow-x-auto">
      <table className={cn('w-full text-sm', className)}>{children}</table>
    </div>
  )
}

export function TableHead({ children, className }: TableProps) {
  return <thead className={cn('border-b border-[var(--color-border)]/50', className)}>{children}</thead>
}

export function TableBody({ children, className }: TableProps) {
  return <tbody className={cn('', className)}>{children}</tbody>
}

export function TableRow({ children, className }: TableProps) {
  return <tr className={cn('border-b border-[var(--color-border)]/50 hover:bg-[var(--color-surface-2)]/40 transition-[background-color] duration-200', className)}>{children}</tr>
}

export function TableHeaderCell({ children, className, onClick }: TableProps & { onClick?: () => void }) {
  return (
    <th className={cn('px-4 py-3 text-left font-medium text-[var(--color-text-muted)]', onClick && 'cursor-pointer select-none', className)} onClick={onClick}>
      {children}
    </th>
  )
}

export function TableCell({ children, className }: TableProps) {
  return <td className={cn('px-4 py-3 text-[var(--color-text)]', className)}>{children}</td>
}