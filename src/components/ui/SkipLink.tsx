export function SkipLink({ href = '#main', children = 'Skip to main content' }: { href?: string; children?: string }) {
  return (
    <a
      href={href}
      className="sr-only rounded-sm bg-surface px-4 py-2 text-sm font-medium text-accent focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-10"
    >
      {children}
    </a>
  )
}
