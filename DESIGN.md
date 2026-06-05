# Design

## Theme

Grounded, story-first. Light mode only. OKLCH olive-tinted neutrals (not cream) with committed olive green and amber accents. Bitter (slab serif) headings give directness and weight; Fira Sans (humanist sans) body carries warmth. Motion is present but restrained, with full `prefers-reduced-motion` support.

_Last updated: 2026-06-05 — fonts changed from Lora/Inter to Bitter/Fira Sans; palette migrated to OKLCH; SectionEyebrow reduced to hero-only; CaseCard stat grid removed in favour of narrative result._

---

## Color Palette

| Token | OKLCH | Role |
|---|---|---|
| `--primary-background` | `oklch(0.97 0.008 130)` | Body background — olive-tinted near-white |
| `--secondary-background` | `oklch(0.93 0.012 130)` | Section alt surface |
| `--contrast-background` | `oklch(0.22 0.04 145)` | Deep olive-dark pull-quote sections |
| `--accent-primary` | `oklch(0.50 0.09 135)` | Olive green — CTAs, active states |
| `--accent-secondary` | `oklch(0.52 0.08 68)` | Warm amber-brown — secondary accent |
| `--accent-warm` | `oklch(0.68 0.10 65)` | Amber — warm highlight |
| `--text-primary` | `oklch(0.20 0.02 130)` | Headings, body — ≈9:1 contrast ✓ |
| `--text-secondary` | `oklch(0.40 0.03 130)` | Supporting copy — ≈5.5:1 ✓ |
| `--text-muted` | `oklch(0.50 0.02 130)` | Labels, captions — ≈4.6:1 ✓ WCAG AA |
| `--text-on-dark` | `oklch(0.95 0.008 130)` | Text on `--contrast-background` |
| `--text-on-dark-muted` | `oklch(0.70 0.015 130)` | Muted text on dark sections |
| `--border` | `oklch(0.85 0.015 130)` | Olive-tinted dividers |

Tailwind v4 mapping lives in `src/app/globals.css` under `@theme inline` as `--color-*` aliases.

---

## Typography

**Scale approach**: display/heading in Lora (serif), body in Inter (sans-serif), labels/code in JetBrains Mono. Size contrast between steps is clear; weight contrast used for hierarchy within the same size.

| Role | Font | Weight | Size | Usage |
|---|---|---|---|---|
| Display / H1 | Lora | Regular (400) | `text-4xl` → `text-6xl` | Hero headings |
| H2 | Lora | Regular (400) | `text-3xl` → `text-4xl` | Section headings |
| H3 | Lora | Regular (400) | `text-xl` → `text-2xl` | Card titles |
| Body large | Inter | Regular (400) | `text-base` → `text-lg` | Lead paragraphs, descriptions |
| Body | Inter | Regular (400) | `text-base` | General copy |
| Label / Caption | JetBrains Mono | Regular | `text-xs` → `text-sm` | Tags, timestamps, metric labels |
| Nav | Inter | Regular | `text-sm` → `text-base` | Navigation links |

Heading letter-spacing: `tracking-tight`. Body line-height: `leading-relaxed`. Eyebrow/tag text: `uppercase tracking-wider`.

Google Fonts loaded via `next/font/google`: `--font-bitter`, `--font-fira`, `--font-jetbrains-mono`.

---

## Spacing & Layout

- Max content width: `max-w-6xl` (1152px) for wide sections, `max-w-4xl` (896px) for reading sections
- Horizontal padding: `px-6 md:px-10`
- Section vertical padding: `py-20 md:py-28` (wide), `py-20 md:py-24` (reading)
- Grid: 12-column for hero (7/5 split), 2-column for cards at `md`
- Card internal padding: `p-6 md:p-7`
- Gap between cards: `gap-6 md:gap-8`

---

## Border Radius

| Token | Value | Usage |
|---|---|---|
| `--radius-sm` | `4px` | Tags, small badges |
| `--radius-md` | `8px` | Buttons, nav resume link, cards |
| `--radius-lg` | `16px` | Hero image container |

---

## Shadows

| Token | Value | Usage |
|---|---|---|
| `--shadow-sm` | `0 1px 3px rgba(60,50,40,0.06)` | Resting card state |
| `--shadow-md` | `0 4px 12px rgba(60,50,40,0.08)` | Card hover state, hero image |
| `--shadow-lg` | `0 8px 24px rgba(60,50,40,0.12)` | Modals (unused currently) |

---

## Motion

Library: **Framer Motion** (`framer-motion`).

**Patterns in use:**

| Pattern | Config | Usage |
|---|---|---|
| Page entrance | `opacity 0→1, y 18→0, duration 0.6, ease [0.4,0,0.2,1]` | Hero heading |
| Staggered entrance | Same + `delay: index * 0.08` | Hero sub-elements (p, buttons) |
| Scroll reveal | `whileInView, viewport once, margin -50/-80px` | Cards, blockquote, section content |
| Card hover lift | `whileHover y: -4` | CaseCard |
| Arrow slide | `group-hover:translate-x-1` | "看完整案例" link arrow |

No reduced-motion guard currently present (gap to address in future pass).

---

## Components

### Nav
Sticky top nav, `z-40`, `backdrop-blur-sm`, `bg-primary-background/80`. Left: `郭哲瑋 Jim Kuo` in Lora (heading font). Right: Work / Writing / About links + separator + 履歷 button. Active link shown in `accent-primary`. Mobile: resume button hidden at `md:hidden`.

### ButtonLink
Two variants:
- `primary`: `bg-accent-primary text-text-on-dark`, hover darkens to `#5b6a42`, soft shadow
- `ghost`: `border-border text-text-primary`, hover shifts to `accent-primary` border + text

Renders as Next.js `<Link>` when `to` prop given, `<a>` otherwise. External links get `target="_blank" rel="noreferrer"`.

### CaseCard
`motion.article` with scroll reveal + hover lift. Structure: tag badges (mono uppercase) → H3 title → summary paragraph → stat grid (2-col, mono numerals in `accent-primary`) → "看完整案例" link with arrow. Border, rounded-lg, shadow-sm → shadow-md on hover. Full height flex column.

### SectionEyebrow
Small uppercase tracked label used above section headings. Currently appears on every section (精選案例, 最新思考, etc.). Font: Inter, size: small, color: text-secondary.

### ArticleListItem
Used in writing section listing. Structure not yet audited in detail — refer to `src/components/ArticleListItem.tsx`.

### Footer
Not yet audited — refer to `src/components/Footer.tsx`.

---

## Pages

| Route | File | Notes |
|---|---|---|
| `/` | `src/app/page.tsx` | 電梯簡報 + 精選案例水平畫廊（前3則）+ CTA |
| `/work` | `src/app/work/page.tsx` | 個案分析列表 |
| `/work/[slug]` | `src/app/work/[slug]/page.tsx` | 個案詳細 |
| `/writing` | `src/app/writing/page.tsx` | 文章列表（nav 已移除入口，頁面仍存在）|
| `/about` | `src/app/about/page.tsx` | 關於我（含圓形頭像 /images/avatar.jpg）|

Data driven from `src/data/cases.ts` and `src/data/articles.ts`.

## Nav

| 項目 | 路由 | 行為 |
|---|---|---|
| Logo「郭哲瑋 Jim Kuo」| `/` | 點擊同頁：不在頂端 → scroll top；已在頂端 → reload |
| 首頁 | `/` | 同上 |
| 個案分析 | `/work` | 同上 |
| 關於我 | `/about` | 同上 |
| 履歷 ↓ | Google Drive | 新分頁開啟 |

## Pending（待 Jim 填入）

- `public/images/avatar.jpg` — 頭像照片（About 頁面使用，建議 400×400px 以上正方形）
- `src/app/page.tsx` Section 1 — 電梯簡報正文（✏️ 標記處）
- `src/app/page.tsx` Section 3 — 真實 email + LinkedIn 連結
- `src/app/about/page.tsx` — 真實 email + LinkedIn 連結

---

## Stack

- **Framework**: Next.js (App Router), TypeScript
- **Styling**: Tailwind CSS v4 (`@theme inline` in `globals.css`)
- **Motion**: Framer Motion
- **Icons**: Lucide React
- **Fonts**: next/font/google (Lora, Inter, JetBrains Mono)
- **Deployment**: GitHub repo `JimKuo-Lab/portfolio-v2` (public)
