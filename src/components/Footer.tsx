import Logo from './Logo'
import { COPYRIGHT_YEAR, SITE_NAME, SOURCE_URL } from '@/lib/site'

export default function Footer() {
  return (
    <footer className="border-t border-foam-line px-6 py-6">
      <div className="flex flex-col items-center justify-between gap-3 text-xs text-ink-dim sm:flex-row">
        <span className="flex items-center gap-2">
          <Logo className="h-4 w-4 text-ink" />
          © {COPYRIGHT_YEAR} {SITE_NAME}
        </span>
        <span>Demo project · Script Valley</span>
        <nav className="flex items-center gap-5">
          <a href="#try" className="transition-colors hover:text-ink">
            Try it
          </a>
          <a href="#faq" className="transition-colors hover:text-ink">
            FAQ
          </a>
          <a href={SOURCE_URL} target="_blank" rel="noreferrer" className="transition-colors hover:text-ink">
            Source ↗
          </a>
        </nav>
      </div>
    </footer>
  )
}