'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { SectionEyebrow } from '@/components/SectionEyebrow'
import { ArticleListItem } from '@/components/ArticleListItem'
import { articles, recentNote } from '@/data/articles'

const categories = ['全部', '產品思考', '工具與 AI', '生活觀察'] as const
type Category = (typeof categories)[number]

export default function Writing() {
  const [active, setActive] = useState<Category>('全部')
  const filtered = active === '全部' ? articles : articles.filter((a) => a.category === active)

  return (
    <main className="w-full bg-primary-background">
      <section className="max-w-3xl mx-auto px-6 md:px-10 pt-16 md:pt-20 pb-10">
        <SectionEyebrow className="mb-4">Writing</SectionEyebrow>
        <h1 className="font-heading text-4xl md:text-5xl text-text-primary tracking-tight mb-4">
          我寫,因為我還在想
        </h1>
        <p className="font-body text-text-secondary leading-relaxed">
          有些是產品上的觀察,有些是工具與 AI 的試用,有些只是生活裡的小發現。沒有要教你什麼,只是把我想清楚的部分留下來。
        </p>
      </section>

      <section className="max-w-3xl mx-auto px-6 md:px-10 pb-10">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-secondary-background border border-border rounded-lg p-6 md:p-8"
        >
          <div className="flex items-center gap-3 mb-3">
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent-secondary">
              Now · {recentNote.date}
            </span>
          </div>
          <h2 className="font-heading text-2xl text-text-primary mb-3">{recentNote.title}</h2>
          <p className="font-body text-text-primary leading-[1.85]">{recentNote.body}</p>
        </motion.div>
      </section>

      <section className="max-w-3xl mx-auto px-6 md:px-10 pb-4">
        <div role="tablist" aria-label="文章分類" className="flex flex-wrap gap-2 border-b border-border pb-4">
          {categories.map((c) => (
            <button
              key={c}
              role="tab"
              aria-selected={active === c}
              onClick={() => setActive(c)}
              className={`font-body text-sm px-3 py-1.5 rounded-full transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary ${
                active === c
                  ? 'bg-contrast-background text-text-on-dark'
                  : 'text-text-secondary hover:text-text-primary border border-border'
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </section>

      <section className="max-w-3xl mx-auto px-6 md:px-10 pb-24 md:pb-32">
        {filtered.length === 0 ? (
          <p className="font-body text-text-muted py-16 text-center">這個分類還沒有文章。</p>
        ) : (
          <div>
            {filtered.map((a, i) => <ArticleListItem key={a.slug} article={a} index={i} />)}
          </div>
        )}
      </section>
    </main>
  )
}
