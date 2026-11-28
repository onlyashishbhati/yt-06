import Link from 'next/link'
import { EXAMPLE_REPOS, SITE_NAME, SITE_TAGLINE } from '@/lib/site'

// Starter home page. It only proves the setup works (fonts, color tokens, routing).
// The tutorial replaces it with the real landing page.
const SWATCHES = [
  { name: 'foam', className: 'bg-foam' },
  { name: 'foam-shade', className: 'bg-foam-shade' },
  { name: 'foam-line', className: 'bg-foam-line' },
  { name: 'ink-dim', className: 'bg-ink-dim' },
  { name: 'ink', className: 'bg-ink' },
]

export default function Home() {
  const [example] = EXAMPLE_REPOS

  return (
    <main className="mx-auto flex min-h-screen max-w-2xl flex-col items-center justify-center gap-6 px-6 text-center">
      <p className="font-mono text-xs uppercase tracking-wider text-ink-dim">Starter pack</p>

      <h1 className="font-heading text-5xl font-medium tracking-[-0.035em] text-ink sm:text-6xl">{SITE_NAME}</h1>
      <p className="text-ink-dim">{SITE_TAGLINE}</p>

      <ul className="flex items-center gap-3" aria-label="Color tokens from globals.css">
        {SWATCHES.map(({ name, className }) => (
          <li key={name} className="flex flex-col items-center gap-2">
            <span className={`h-10 w-10 rounded-full border border-foam-line ${className}`} />
            <span className="font-mono text-[11px] text-ink-dim">{name}</span>
          </li>
        ))}
      </ul>

      <Link
        href={`/reef/${example.owner}/${example.repo}`}
        className="rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-foam transition-transform hover:-translate-y-0.5"
      >
        Open the explorer route
      </Link>
    </main>
  )
}
