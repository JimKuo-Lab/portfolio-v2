import { MailIcon, Link2Icon } from 'lucide-react'

export function Footer() {
  return (
    <footer className="w-full border-t border-border bg-primary-background mt-24">
      <div className="max-w-6xl mx-auto px-6 md:px-10 py-10 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <p className="font-body text-sm text-text-muted">
          © {new Date().getFullYear()} 郭哲瑋 Jim Kuo · 寫於台北
        </p>
        <div className="flex items-center gap-5">
          <a
            href="mailto:hello@jimkuo.example"
            className="inline-flex items-center gap-2 text-sm text-text-secondary hover:text-accent-primary transition-colors"
          >
            <MailIcon className="w-4 h-4" aria-hidden /> Email
          </a>
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 text-sm text-text-secondary hover:text-accent-primary transition-colors"
          >
            <Link2Icon className="w-4 h-4" aria-hidden /> LinkedIn
          </a>
        </div>
      </div>
    </footer>
  )
}
