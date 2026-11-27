import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { cn } from '../../lib/utils'

type Variant = 'primary' | 'secondary' | 'ghost' | 'destructive' | 'outline'

type Size = 'sm' | 'md' | 'lg'

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant
  size?: Size
  children: ReactNode
}

const variantStyles: Record<Variant, string> = {
  primary: 'bg-[var(--color-accent)] text-[var(--color-accent-foreground)] hover:bg-[#e6a700] hover:text-[var(--color-accent-foreground)]',
  secondary: 'bg-[var(--color-surface)] text-[var(--color-text)] hover:bg-[var(--color-surface-2)] hover:text-[var(--color-text)]',
  ghost: 'bg-transparent text-[var(--color-text)] hover:bg-[var(--color-accent)]/10 hover:text-[var(--color-accent)]',
  destructive: 'bg-[var(--color-b3)] text-[var(--color-b3-foreground)] hover:bg-[var(--color-b3)]/90 hover:text-[var(--color-b3-foreground)]/90',
  outline: 'bg-transparent border border-[var(--color-border)] text-[var(--color-text)] hover:bg-[var(--color-accent)]/10 hover:text-[var(--color-accent)]',
}

const sizeStyles: Record<Size, string> = {
  sm: 'h-10 px-4 text-sm rounded-[var(--radius-sm)] font-medium', // 40px height
  md: 'h-11 px-5 text-sm rounded-[var(--radius-md)] font-medium', // 44px height
  lg: 'h-12 px-6 text-base rounded-[var(--radius-lg)] font-medium', // 48px height
}

export function Button({ className, variant = 'primary', size = 'md', children, ...props }: ButtonProps) {
  return (
    <button
      className={cn(
        'inline-flex items-center justify-center gap-2 transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] focus-visible:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-md active:scale-[0.98]',
        variantStyles[variant],
        sizeStyles[size],
        className,
      )}
      {...props}
    >
      {children}
    </button>
  )
}