/** Marks AI-generated content. Decorative: always paired with text. */
export function SparkleIcon({ className = '', small = false }: { className?: string; small?: boolean }) {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true" focusable="false" className={`${small ? 'size-3' : 'size-4'} shrink-0 fill-current ${className}`}>
      <path d="M7 1.5c.45 3.3 1.95 4.8 5.25 5.25C8.95 7.2 7.45 8.7 7 12c-.45-3.3-1.95-4.8-5.25-5.25C5.05 6.3 6.55 4.8 7 1.5z" />
      <path d="M12.5 9.5c.2 1.45.85 2.1 2.3 2.3-1.45.2-2.1.85-2.3 2.3-.2-1.45-.85-2.1-2.3-2.3 1.45-.2 2.1-.85 2.3-2.3z" />
    </svg>
  )
}
