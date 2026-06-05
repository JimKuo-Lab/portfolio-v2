'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

const links = [
  { href: '/', label: '首頁' },
  { href: '/work', label: '個案分析' },
  { href: '/about', label: '關於我' },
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
        <div className="flex items-center gap-6 md:gap-8">
          <ul className="flex items-center gap-6 md:gap-8">
            {links.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className={`font-body text-sm md:text-base transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary rounded-sm ${
                    (l.href === '/' ? pathname === '/' : pathname.startsWith(l.href))
                      ? 'text-accent-primary'
                      : 'text-text-secondary hover:text-text-primary'
                  }`}
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <span className="hidden md:block w-px h-4 bg-border" />
          <a
            href="https://drive.google.com/file/d/197FUKuKR38f9TFXhI2fr_WHcfV2Nyl9x/view?usp=sharing"
            target="_blank"
            rel="noreferrer"
            className="hidden md:inline-flex items-center gap-1.5 font-body text-sm px-3 py-1.5 rounded-md border border-border text-text-secondary hover:border-accent-primary hover:text-accent-primary transition-colors"
          >
            履歷 ↓
          </a>
        </div>
      </nav>
    </header>
  )
}
