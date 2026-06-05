'use client'

import { motion } from 'framer-motion'
import { ArrowRightIcon } from 'lucide-react'
import type { Article } from '@/data/articles'

type Props = {
  article: Article
  index?: number
  showCategory?: boolean
}

export function ArticleListItem({ article, index = 0, showCategory = true }: Props) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.45, delay: index * 0.05 }}
      className="group py-7 border-b border-border last:border-b-0"
    >
      <div className="flex items-center gap-3 mb-2">
        <span className="font-mono text-xs text-text-muted">{article.date}</span>
        {showCategory && (
          <span className="font-mono text-[11px] uppercase tracking-wider text-accent-secondary">
            · {article.category}
          </span>
        )}
      </div>
      <h3 className="font-heading text-xl md:text-2xl text-text-primary leading-snug mb-2 group-hover:text-accent-primary transition-colors">
        {article.title}
      </h3>
      <p className="font-body text-text-secondary leading-relaxed mb-3 max-w-2xl">
        {article.summary}
      </p>
      <a href={`/writing/${article.slug}`} className="inline-flex items-center gap-1.5 font-body text-sm text-accent-primary hover:gap-2 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary rounded-sm">
        閱讀全文
        <ArrowRightIcon className="w-4 h-4" aria-hidden />
      </a>
    </motion.article>
  )
}
