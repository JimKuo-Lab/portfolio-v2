'use client'

import { use } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowLeftIcon } from 'lucide-react'
import { getCase } from '@/data/cases'
import { SectionEyebrow } from '@/components/SectionEyebrow'
import { ButtonLink } from '@/components/Button'

function Section({
  eyebrow,
  title,
  children,
  emphasized,
}: {
  eyebrow: string
  title: string
  children: React.ReactNode
  emphasized?: boolean
}) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5 }}
      className={`py-12 ${emphasized ? 'border-y border-border bg-secondary-background/40 -mx-6 md:-mx-10 px-6 md:px-10 rounded-md' : ''}`}
    >
      <SectionEyebrow className="mb-3">{eyebrow}</SectionEyebrow>
      <h2 className="font-heading text-2xl md:text-3xl text-text-primary tracking-tight mb-6">{title}</h2>
      <div className="font-body text-text-primary leading-[1.85]">{children}</div>
    </motion.section>
  )
}

export default function WorkDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params)
  const caseItem = getCase(slug)

  if (!caseItem) {
    return (
      <main className="w-full bg-primary-background min-h-[60vh]">
        <div className="max-w-3xl mx-auto px-6 md:px-10 py-24 text-center">
          <h1 className="font-heading text-3xl text-text-primary mb-4">找不到這個案例</h1>
          <p className="font-body text-text-secondary mb-8">它可能還沒寫完,或者被我搬走了。</p>
          <ButtonLink to="/work" variant="primary">回到 Work</ButtonLink>
        </div>
      </main>
    )
  }

  return (
    <main className="w-full bg-primary-background">
      <article>
        <header className="max-w-3xl mx-auto px-6 md:px-10 pt-12 md:pt-16 pb-10">
          <Link
            href="/work"
            className="inline-flex items-center gap-1.5 font-body text-sm text-text-secondary hover:text-accent-primary mb-8 transition-colors"
          >
            <ArrowLeftIcon className="w-4 h-4" aria-hidden /> 回到所有案例
          </Link>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex flex-wrap gap-2 mb-5">
              {caseItem.tags.map((t) => (
                <span
                  key={t}
                  className="font-mono text-[11px] uppercase tracking-wider px-2 py-1 rounded-sm bg-secondary-background text-text-secondary"
                >
                  {t}
                </span>
              ))}
            </div>
            <h1 className="font-heading text-3xl md:text-5xl leading-tight text-text-primary tracking-tight mb-5">
              {caseItem.title}
            </h1>
            <p className="font-body text-lg text-text-secondary leading-relaxed">{caseItem.summary}</p>
            <div className="grid grid-cols-2 gap-6 mt-10 pt-8 border-t border-border max-w-md">
              {caseItem.stats.map((s) => (
                <div key={s.label}>
                  <div className="font-mono text-3xl md:text-4xl text-accent-primary font-semibold">{s.value}</div>
                  <div className="font-body text-xs text-text-muted mt-1">{s.label}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </header>

        {caseItem.cover && (
          <div className="max-w-5xl mx-auto px-6 md:px-10 mb-16">
            <div className="rounded-lg overflow-hidden border border-border shadow-sm">
              <img
                src={caseItem.cover}
                alt={`${caseItem.shortTitle} 視覺意象`}
                className="w-full h-[280px] md:h-[440px] object-cover"
              />
            </div>
          </div>
        )}

        <div className="max-w-3xl mx-auto px-6 md:px-10 pb-24 md:pb-32">
          <Section eyebrow="01" title="背景與問題">
            <p>{caseItem.background}</p>
          </Section>

          <Section eyebrow="02" title="我的判斷與取捨" emphasized>
            <ul className="space-y-5">
              {caseItem.judgment.map((j, i) => (
                <li key={i} className="font-body text-text-primary leading-[1.85]">{j}</li>
              ))}
            </ul>
            <blockquote className="mt-10 border-l-2 border-accent-primary pl-5 py-2 font-heading italic text-xl md:text-2xl text-text-primary leading-relaxed">
              「{caseItem.pullQuote}」
            </blockquote>
          </Section>

          <Section eyebrow="03" title="關鍵行動">
            <ul className="space-y-4">
              {caseItem.actions.map((a, i) => (
                <li key={i} className="flex gap-4 font-body text-text-primary leading-relaxed">
                  <span className="font-mono text-sm text-accent-secondary mt-1.5">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span>{a}</span>
                </li>
              ))}
            </ul>
          </Section>

          <Section eyebrow="04" title="結果與反思">
            <ul className="space-y-3 mb-8">
              {caseItem.results.map((r, i) => (
                <li key={i} className="font-body text-text-primary leading-relaxed">· {r}</li>
              ))}
            </ul>
            <p className="font-body text-text-secondary leading-[1.85]">{caseItem.reflection}</p>
          </Section>

          <div className="mt-16 pt-10 border-t border-border">
            <ButtonLink to="/work" variant="ghost">← 看其他案例</ButtonLink>
          </div>
        </div>
      </article>
    </main>
  )
}
