'use client'

import { motion } from 'framer-motion'
import { ButtonLink } from '@/components/Button'
import { CaseCard } from '@/components/CaseCard'
import { ArticleListItem } from '@/components/ArticleListItem'
import { SectionEyebrow } from '@/components/SectionEyebrow'
import { cases } from '@/data/cases'
import { articles } from '@/data/articles'

export default function Home() {
  const featured = cases.slice(0, 2)
  const latest = articles.slice(0, 2)

  return (
    <main className="w-full">
      {/* Hero */}
      <section className="bg-primary-background">
        <div className="max-w-6xl mx-auto px-6 md:px-10 pt-16 md:pt-24 pb-20 md:pb-28 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
            >
              <SectionEyebrow className="mb-5">AI Product Manager · 台北</SectionEyebrow>
              <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl leading-[1.15] text-text-primary tracking-tight">
                在複雜關係中,把抽象想法
                <br />
                變成具體可落地系統的
                <span className="text-accent-primary"> AI PM</span>
              </h1>
            </motion.div>
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.12, ease: [0.4, 0, 0.2, 1] }}
              className="font-body text-base md:text-lg text-text-secondary leading-relaxed mt-6 max-w-xl"
            >
              具備集團與中型企業營運經驗,擅長 0-1 產品開發、AI 導入與跨功能協作。
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.22 }}
              className="flex flex-col sm:flex-row gap-3 mt-9"
            >
              <ButtonLink to="/work" variant="primary">看我的案例</ButtonLink>
              <ButtonLink to="/about" variant="ghost">認識我</ButtonLink>
            </motion.div>
          </div>
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.4, 0, 0.2, 1] }}
            className="lg:col-span-5"
          >
            <div className="relative rounded-lg overflow-hidden shadow-md border border-border bg-secondary-background">
              <img
                src="https://images.unsplash.com/photo-1499914485622-a88fac536970?auto=format&fit=crop&w=900&q=80"
                alt="桌上的筆記本、咖啡與植物——日常思考的場景"
                className="w-full h-[360px] md:h-[480px] object-cover"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Problem resonance */}
      <section className="bg-contrast-background">
        <div className="max-w-4xl mx-auto px-6 md:px-10 py-20 md:py-28">
          <motion.blockquote
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7 }}
            className="font-heading text-2xl md:text-4xl leading-[1.5] text-text-on-dark"
          >
            很多產品死在想法和執行之間的落差。
            <br className="hidden md:block" />
            <span className="text-[#D9CFBF]">關係複雜時,規格對不上;組織混亂時,方向跑掉。</span>
            <br className="hidden md:block" />
            我的工作,是讓這兩件事不要發生。
          </motion.blockquote>
          <div className="mt-10 flex items-center gap-4 text-text-on-dark/70">
            <span className="h-px w-10 bg-text-on-dark/40" />
            <span className="font-mono text-xs uppercase tracking-[0.2em]">Jim Kuo</span>
          </div>
        </div>
      </section>

      {/* Featured cases */}
      <section className="bg-primary-background">
        <div className="max-w-6xl mx-auto px-6 md:px-10 py-20 md:py-28">
          <div className="flex items-end justify-between mb-12 flex-wrap gap-4">
            <div>
              <SectionEyebrow className="mb-3">精選案例</SectionEyebrow>
              <h2 className="font-heading text-3xl md:text-4xl text-text-primary tracking-tight">
                我做過、還願意一講再講的事
              </h2>
            </div>
            <a href="/work" className="font-body text-sm text-accent-primary hover:underline self-start md:self-end">
              查看全部 →
            </a>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            {featured.map((c, i) => <CaseCard key={c.slug} caseItem={c} index={i} />)}
          </div>
        </div>
      </section>

      {/* Latest writing */}
      <section className="bg-secondary-background">
        <div className="max-w-4xl mx-auto px-6 md:px-10 py-20 md:py-24">
          <SectionEyebrow className="mb-3">最新思考</SectionEyebrow>
          <h2 className="font-heading text-3xl md:text-4xl text-text-primary tracking-tight mb-8">
            我最近在想的事
          </h2>
          <div>
            {latest.map((a, i) => <ArticleListItem key={a.slug} article={a} index={i} />)}
          </div>
          <div className="mt-8">
            <a href="/writing" className="font-body text-sm text-accent-primary hover:underline">所有文章 →</a>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-primary-background">
        <div className="max-w-3xl mx-auto px-6 md:px-10 py-24 md:py-32 text-center">
          <h2 className="font-heading text-4xl md:text-5xl text-text-primary mb-6 tracking-tight">想聊聊?</h2>
          <p className="font-body text-base md:text-lg text-text-secondary leading-relaxed mb-10 max-w-xl mx-auto">
            不管是產品、AI、或者只是好奇心驅動的對話,我都歡迎。
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <ButtonLink href="mailto:hello@jimkuo.example" variant="primary">寄信給我</ButtonLink>
            <ButtonLink href="https://linkedin.com" external variant="ghost">LinkedIn</ButtonLink>
          </div>
        </div>
      </section>
    </main>
  )
}
