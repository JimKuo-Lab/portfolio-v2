type Props = {
  children: React.ReactNode
  className?: string
}

export function SectionEyebrow({ children, className = '' }: Props) {
  return (
    <div className={`font-mono text-xs uppercase tracking-[0.18em] text-accent-secondary ${className}`}>
      {children}
    </div>
  )
}
