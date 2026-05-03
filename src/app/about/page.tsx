'use client'

import { motion } from 'framer-motion'
import { MailIcon, Link2Icon } from 'lucide-react'
import { SectionEyebrow } from '@/components/SectionEyebrow'

const timeline = [
  {
    year: '2024 — 現在',
    role: 'Senior Product Manager',
    company: '車車科技 · 大檸檬計畫',
    note: '帶領 0-1 AI 產品從零到上線,負責跨部門對齊與產品策略。',
  },
  {
    year: '2021 — 2024',
    role: 'Product Manager',
    company: '微程式資訊',
    note: '負責智慧停車產品線,從手動營運走向數據驅動。',
  },
  {
    year: '2019 — 2021',
    role: 'Associate PM / 營運專案',
    company: '某中型集團',
    note: '在集團體系裡學會了什麼叫做「複雜的關係」。',
  },
]

const interests = [
  'AI Agent 框架的演進,以及它對 PM 角色的重新定義',
  '台灣中小企業導入 AI 的真實障礙與節奏',
  '正在讀:《The Hard Thing About Hard Things》(第二次)',
  '週末的越野跑,以及它教我的事',
]

function Block({ title, body, children }: { title: string; body?: string; children?: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5 }}
      className="mb-12"
    >
      <h2 className="font-heading text-2xl md:text-3xl text-text-primary mb-4 tracking-tight">{title}</h2>
      {body && <p className="font-body text-text-primary leading-[1.9]">{body}</p>}
      {children}
    </motion.div>
  )
}

export default function About() {
  return (
    <main className="w-full bg-primary-background">
      <section className="max-w-3xl mx-auto px-6 md:px-10 pt-16 md:pt-20 pb-12">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-5 mb-8"
        >
          <img
            src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=200&q=80"
            alt="郭哲瑋 Jim Kuo 的頭像"
            className="w-20 h-20 md:w-24 md:h-24 rounded-full object-cover border-2 border-accent-secondary"
          />
          <div>
            <SectionEyebrow className="mb-2">About</SectionEyebrow>
            <h1 className="font-heading text-3xl md:text-4xl text-text-primary tracking-tight">
              郭哲瑋 <span className="text-text-muted font-normal">Jim Kuo</span>
            </h1>
            <p className="font-body text-text-secondary mt-2">
              在複雜關係中,把抽象想法變成具體可落地系統的 AI PM。
            </p>
          </div>
        </motion.div>
      </section>

      <section className="max-w-3xl mx-auto px-6 md:px-10 pb-12">
        <Block
          title="工作上我是這樣的人"
          body="我做產品的方式,可能跟很多人不太一樣。我會在動手之前,先花時間搞清楚每個利害關係人真正在乎的是什麼。我相信好的產品不是先有規格,而是先有共識。我擅長把模糊的問題拆成可以被討論的小單元,也習慣在團隊裡扮演那個「翻譯者」——把工程語言講給營運聽,把客戶語言講給工程聽。"
        />
        <Block
          title="工作外我是這樣的人"
          body="我喜歡往野外跑——爬山、越野跑、偶爾露營,週末常常不在台北。但我也是個典型的咖啡廳常客,固定有幾間會去坐一整天的店。我會看比較慢的書(目前桌上是 Daniel Kahneman),也喜歡那種跨領域、超過兩小時、會讓人忘記時間的對話。運動對我來說不是健身,是讓自己保持誠實的一種方式。"
        />
        <Block title="現在在關注什麼">
          <ul className="space-y-3 mt-2">
            {interests.map((i) => (
              <li key={i} className="font-body text-text-primary leading-relaxed flex gap-3">
                <span className="text-accent-primary mt-1.5">·</span>
                <span>{i}</span>
              </li>
            ))}
          </ul>
        </Block>
      </section>

      <section className="max-w-3xl mx-auto px-6 md:px-10 pb-12">
        <SectionEyebrow className="mb-4">經歷</SectionEyebrow>
        <h2 className="font-heading text-2xl md:text-3xl text-text-primary mb-8 tracking-tight">走過的路</h2>
        <ol className="border-l border-border pl-6 md:pl-8 space-y-8">
          {timeline.map((t) => (
            <li key={t.year} className="relative">
              <span className="absolute -left-[33px] md:-left-[41px] top-1.5 w-2.5 h-2.5 rounded-full bg-accent-primary border-2 border-primary-background" />
              <div className="font-mono text-xs uppercase tracking-wider text-accent-secondary mb-1">{t.year}</div>
              <div className="font-heading text-lg text-text-primary">
                {t.role} <span className="font-body text-sm text-text-secondary font-normal">· {t.company}</span>
              </div>
              <p className="font-body text-text-secondary leading-relaxed mt-1">{t.note}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="max-w-3xl mx-auto px-6 md:px-10 pb-24 md:pb-32">
        <div className="border-t border-border pt-10">
          <SectionEyebrow className="mb-3">Contact</SectionEyebrow>
          <h2 className="font-heading text-2xl md:text-3xl text-text-primary mb-6">想聊聊就直接寫信來</h2>
          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="mailto:hello@jimkuo.example"
              className="inline-flex items-center gap-2 font-body text-text-primary hover:text-accent-primary transition-colors"
            >
              <MailIcon className="w-4 h-4" aria-hidden /> hello@jimkuo.example
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 font-body text-text-primary hover:text-accent-primary transition-colors"
            >
              <Link2Icon className="w-4 h-4" aria-hidden /> linkedin.com/in/jimkuo
            </a>
          </div>
        </div>
      </section>
    </main>
  )
}
