'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowRightIcon } from 'lucide-react'
import { ButtonLink } from '@/components/Button'
import { cases } from '@/data/cases'

const featured = cases.slice(0, 3)

export default function Home() {
  return (
    <main className="w-full">

      {/* ─────────────────────────────────────────────────────────────
          Section 1 — 自我介紹（電梯簡報）
          ✏️ 填寫說明：這一區是你的 30 秒版本，版本 A 架構：
            [身份定位] → [核心做法 + 具體故事] → [合作的感受]
          ───────────────────────────────────────────────────────────── */}
      <section className="bg-primary-background">
        <div className="max-w-3xl mx-auto px-6 md:px-10 pt-20 md:pt-28 pb-16 md:pb-20">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
          >
            {/* ✏️ [身份定位] 替換這一行：你的角色 + 一個定語，例如「AI PM・在混亂中找到秩序的人」 */}
            <p className="font-body text-sm text-accent-secondary tracking-wide mb-5 uppercase">
              AI Product Manager · 台北
            </p>

            {/* ✏️ [核心做法] 替換 h1：你做 PM 的第一個動作是什麼？（以終為始的那個邏輯，30 字以內） */}
            <h1 className="font-heading text-4xl md:text-5xl text-text-primary leading-[1.2] tracking-tight mb-7">
              我做 PM 的第一個動作，<br />
              不是列功能，<br className="hidden sm:block" />
              而是先想清楚在解什麼問題。
            </h1>

            {/* ✏️ [具體故事 + 合作感受] 替換這兩段：
                第一段：一個具體案例（攝影機 / 遮陽棚那個故事，或其他類似的）
                第二段：你替跨部門預想困難的那個習慣，用一兩句話說出來
                目標：讀完這兩段，對方記得你的做事方式和合作感 */}
            <div className="space-y-4 font-body text-base md:text-lg text-text-secondary leading-relaxed max-w-2xl">
              <p>
                有一次工程師花了兩週討論怎麼讓攝影機不被陽光干擾。我問了一句「場域有沒有搭遮陽棚？」——問題就消失了。這就是我的做事方式：把資源放在對的問題上，而不是對的解法上。
              </p>
              <p>
                合作的人說，我會在他們開口之前就幫他們想到問題。計畫排好之前，我已經把各方可能撞到的牆標進去了。
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-col sm:flex-row gap-3 mt-10"
          >
            <ButtonLink to="/work" variant="primary">看我的案例</ButtonLink>
            <ButtonLink to="/about" variant="ghost">認識我</ButtonLink>
          </motion.div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          Section 2 — 精選案例畫廊（水平滑動）
          自動抓 cases.ts 前三則，標題 / 摘要在 cases.ts 裡改
          ───────────────────────────────────────────────────────────── */}
      <section className="bg-secondary-background py-16 md:py-20">
        <div className="max-w-6xl mx-auto px-6 md:px-10 mb-8 flex items-end justify-between">
          <h2 className="font-heading text-2xl md:text-3xl text-text-primary tracking-tight">
            精選個案
          </h2>
          <Link
            href="/work"
            className="font-body text-sm text-accent-primary hover:underline flex items-center gap-1"
          >
            全部案例 <ArrowRightIcon className="w-3.5 h-3.5" aria-hidden />
          </Link>
        </div>

        {/* 水平滑動畫廊 */}
        <div className="overflow-x-auto pb-4 scroll-smooth">
          <ul
            className="flex gap-5 px-6 md:px-10 max-w-none"
            style={{ width: 'max-content' }}
          >
            {featured.map((c, i) => (
              <motion.li
                key={c.slug}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.45, delay: i * 0.08, ease: [0.4, 0, 0.2, 1] }}
                className="w-80 md:w-96 flex-shrink-0 bg-primary-background border-t-2 border-accent-primary pt-5 pb-6 px-6 flex flex-col"
              >
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {c.tags.map((t) => (
                    <span
                      key={t}
                      className="font-body text-[11px] px-2 py-0.5 rounded-sm bg-secondary-background text-text-secondary border border-border"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <h3 className="font-heading text-lg md:text-xl text-text-primary leading-snug mb-3 flex-1">
                  {c.title}
                </h3>
                <p className="font-body text-sm text-text-secondary leading-relaxed mb-5">
                  {c.summary}
                </p>
                <Link
                  href={`/work/${c.slug}`}
                  className="inline-flex items-center gap-1.5 font-body text-sm text-accent-primary hover:gap-2.5 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary rounded-sm self-start"
                >
                  看完整案例
                  <ArrowRightIcon className="w-4 h-4" aria-hidden />
                </Link>
              </motion.li>
            ))}
          </ul>
        </div>

        {/* 滑動提示（行動裝置） */}
        <p className="font-body text-xs text-text-muted text-center mt-6 md:hidden">
          左右滑動查看更多
        </p>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          Section 3 — CTA（找到我）
          ✏️ 填寫說明：替換 email 和 LinkedIn 連結為真實資訊
          ───────────────────────────────────────────────────────────── */}
      <section className="bg-contrast-background">
        <div className="max-w-3xl mx-auto px-6 md:px-10 py-20 md:py-24 text-center">
          {/* ✏️ 替換這個標題：你希望訪客主動聯繫你的那句話，直接、不客套 */}
          <h2 className="font-heading text-3xl md:text-4xl text-text-on-dark mb-4 tracking-tight">
            有想法想聊，就直接找我。
          </h2>
          {/* ✏️ 替換這段描述：你歡迎什麼樣的對話（具體說出來比「歡迎各種對話」更有力） */}
          <p className="font-body text-base text-text-on-dark-muted leading-relaxed mb-10 max-w-lg mx-auto">
            不管是產品合作、AI 導入的困難、或只是好奇心驅動的對話，我都想聽。
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            {/* ✏️ 替換 href 為你的真實 email */}
            <ButtonLink href="mailto:hello@jimkuo.example" variant="primary">寄信給我</ButtonLink>
            {/* ✏️ 替換 href 為你的 LinkedIn 網址 */}
            <ButtonLink href="https://linkedin.com" external variant="ghost">LinkedIn</ButtonLink>
          </div>
        </div>
      </section>

    </main>
  )
}
