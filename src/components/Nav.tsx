'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

const links = [
  { href: '/work', label: 'Work' },
  { href: '/writing', label: 'Writing' },
  { href: '/about', label: 'About' },
]

export function Nav() {
  const pathname = usePathname()

  return (
    <header className="w-full border-b border-border bg-primary-background/80 backdrop-blur-sm sticky top-0 z-40">
      <nav
        aria-label="主導覽"
        className="max-w-6xl mx-auto px-6 md:px-10 h-16 flex items-center justify-between"
      >
        <Link
          href="/"
          className="font-heading text-lg md:text-xl text-text-primary hover:text-accent-primary transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary rounded-sm"
        >
          郭哲瑋 <span className="text-text-muted font-normal">Jim Kuo</span>
        </Link>
        <ul className="flex items-center gap-6 md:gap-8">
          {links.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                className={`font-body text-sm md:text-base transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary rounded-sm ${
                  pathname.startsWith(l.href)
                    ? 'text-accent-primary'
                    : 'text-text-secondary hover:text-text-primary'
                }`}
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
