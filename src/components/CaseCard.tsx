'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRightIcon } from 'lucide-react'
import type { CaseStudy } from '@/data/cases'

type Props = {
  caseItem: CaseStudy
  index?: number
}

export function CaseCard({ caseItem, index = 0 }: Props) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, delay: index * 0.08, ease: [0.4, 0, 0.2, 1] }}
      whileHover={{ y: -4 }}
      className="group bg-primary-background border border-border rounded-lg p-6 md:p-7 shadow-sm hover:shadow-md transition-shadow flex flex-col h-full"
    >
      <div className="flex flex-wrap gap-2 mb-4">
        {caseItem.tags.map((t) => (
          <span
            key={t}
            className="font-mono text-[11px] uppercase tracking-wider px-2 py-1 rounded-sm bg-secondary-background text-text-secondary"
          >
            {t}
          </span>
        ))}
      </div>
      <h3 className="font-heading text-xl md:text-2xl text-text-primary leading-snug mb-3 group-hover:text-accent-primary transition-colors">
        {caseItem.title}
      </h3>
      <p className="font-body text-text-secondary leading-relaxed mb-6 flex-1">
        {caseItem.summary}
      </p>
      <div className="grid grid-cols-2 gap-4 mb-6 pt-5 border-t border-border">
        {caseItem.stats.map((s) => (
          <div key={s.label}>
            <div className="font-mono text-2xl md:text-3xl text-accent-primary font-semibold">{s.value}</div>
            <div className="font-body text-xs text-text-muted mt-1">{s.label}</div>
          </div>
        ))}
      </div>
      <Link
        href={`/work/${caseItem.slug}`}
        className="inline-flex items-center gap-1.5 font-body text-sm text-text-primary group-hover:text-accent-primary transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary rounded-sm"
      >
        看完整案例
        <ArrowRightIcon className="w-4 h-4 transition-transform group-hover:translate-x-1" aria-hidden />
      </Link>
    </motion.article>
  )
}
