'use client'

import { motion } from 'framer-motion'
import { CaseCard } from '@/components/CaseCard'
import { SectionEyebrow } from '@/components/SectionEyebrow'
import { cases } from '@/data/cases'

export default function Work() {
  return (
    <main className="w-full bg-primary-background">
      <section className="max-w-6xl mx-auto px-6 md:px-10 pt-16 md:pt-20 pb-12">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <SectionEyebrow className="mb-4">Work</SectionEyebrow>
          <h1 className="font-heading text-4xl md:text-5xl text-text-primary tracking-tight mb-6 max-w-3xl">
            我選擇用案例來介紹自己,而不是用職稱
          </h1>
          <p className="font-body text-base md:text-lg text-text-secondary leading-relaxed max-w-2xl">
            每一個案例,我都試著寫下「我當時為什麼這樣判斷」,而不是只把結果擺出來。做過的事不見得多,但每一件事我都還願意再回頭看一次。
          </p>
        </motion.div>
      </section>

      <section className="max-w-6xl mx-auto px-6 md:px-10 pb-24 md:pb-32">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {cases.map((c, i) => <CaseCard key={c.slug} caseItem={c} index={i} />)}
        </div>
      </section>
    </main>
  )
}
