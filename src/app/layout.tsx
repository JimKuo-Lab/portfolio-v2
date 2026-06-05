import type { Metadata } from 'next'
import { Bitter, Fira_Sans, JetBrains_Mono } from 'next/font/google'
import './globals.css'
import { Nav } from '@/components/Nav'
import { Footer } from '@/components/Footer'

const bitter = Bitter({
  variable: '--font-bitter',
  subsets: ['latin'],
  display: 'swap',
})

const firaSans = Fira_Sans({
  variable: '--font-fira',
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  display: 'swap',
})

const jetbrainsMono = JetBrains_Mono({
  variable: '--font-jetbrains-mono',
  subsets: ['latin'],
  display: 'swap',
})

export const metadata: Metadata = {
  title: '郭哲瑋 Jim Kuo — AI PM 作品集',
  description: '在複雜關係中,把抽象想法變成具體可落地系統的 AI PM。',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="zh-TW"
      className={`${bitter.variable} ${firaSans.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen bg-primary-background text-text-primary font-body flex flex-col">
        <Nav />
        <div className="flex-1">{children}</div>
        <Footer />
      </body>
    </html>
  )
}
