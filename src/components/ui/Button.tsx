import type { ButtonHTMLAttributes } from 'react'

type Variant = 'primary' | 'secondary' | 'ghost'

const VARIANT: Record<Variant, string> = {
  // Primary: accent fill, white text. One per view.
  primary: 'h-8 px-4 bg-accent text-white hover:bg-accent/90',
  // Secondary: white with a 3:1 outline (text-secondary), text-primary.
  secondary: 'h-8 px-4 bg-surface text-text-primary border border-text-secondary hover:bg-surface-raised',
  // Ghost: text only, low emphasis. Min 24px target.
  ghost: 'h-6 px-1 text-accent underline-offset-2 hover:underline',
}

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant
}

export function Button({ variant = 'secondary', className = '', type = 'button', ...props }: ButtonProps) {
  return (
    <button
      type={type}
      className={`inline-flex items-center justify-center gap-2 rounded-sm text-sm font-medium ${VARIANT[variant]} ${className}`}
      {...props}
    />
  )
}
