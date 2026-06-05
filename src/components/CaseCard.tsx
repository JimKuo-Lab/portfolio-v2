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
  const firstResult = caseItem.results[0]

  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, delay: index * 0.08, ease: [0.4, 0, 0.2, 1] }}
      className="group flex flex-col h-full border-t-2 border-accent-primary pt-6"
    >
      <div className="flex flex-wrap gap-2 mb-4">
        {caseItem.tags.map((t) => (
          <span
            key={t}
            className="font-body text-[11px] px-2 py-0.5 rounded-sm bg-secondary-background text-text-secondary border border-border"
          >
            {t}
          </span>
        ))}
      </div>

      <h3 className="font-heading text-xl md:text-2xl text-text-primary leading-snug mb-3 group-hover:text-accent-primary transition-colors duration-200">
        {caseItem.title}
      </h3>

      <p className="font-body text-text-secondary leading-relaxed mb-5 flex-1">
        {caseItem.summary}
      </p>

      {firstResult && (
        <p className="font-body text-sm text-text-muted leading-relaxed mb-5 border-l-0 pl-0">
          <span className="text-accent-primary font-medium">結果：</span>{firstResult}
        </p>
      )}

      <Link
        href={`/work/${caseItem.slug}`}
        className="inline-flex items-center gap-1.5 font-body text-sm text-text-primary group-hover:text-accent-primary transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary rounded-sm self-start"
      >
        看完整案例
        <ArrowRightIcon className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden />
      </Link>
    </motion.article>
  )
}
