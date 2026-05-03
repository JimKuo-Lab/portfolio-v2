import Link from 'next/link'
import type { ReactNode } from 'react'

type Variant = 'primary' | 'ghost'

type Props = {
  variant?: Variant
  children: ReactNode
  className?: string
  to?: string
  href?: string
  external?: boolean
}

const base =
  'inline-flex items-center justify-center px-5 py-2.5 rounded-md font-body text-sm md:text-base transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary focus-visible:ring-offset-2 focus-visible:ring-offset-primary-background'

const variants: Record<Variant, string> = {
  primary: 'bg-accent-primary text-text-on-dark hover:bg-[#5b6a42] shadow-sm hover:shadow-md',
  ghost: 'border border-border text-text-primary hover:border-accent-primary hover:text-accent-primary bg-transparent',
}

export function ButtonLink({ to, href, variant = 'primary', children, className = '', external }: Props) {
  const cls = `${base} ${variants[variant]} ${className}`

  if (to) {
    return <Link href={to} className={cls}>{children}</Link>
  }

  return (
    <a
      href={href}
      className={cls}
      {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
    >
      {children}
    </a>
  )
}
