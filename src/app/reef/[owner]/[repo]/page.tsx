import Link from 'next/link'

type PageProps = { params: Promise<{ owner: string; repo: string }> }

// Starter explorer route: /reef/<owner>/<repo>. The tutorial builds the 3D explorer here.
export default async function ReefPage({ params }: PageProps) {
  const { owner, repo } = await params

  return (
    <main className="mx-auto flex min-h-screen max-w-2xl flex-col items-center justify-center gap-4 px-6 text-center">
      <p className="font-mono text-xs uppercase tracking-wider text-ink-dim">Explorer route</p>
      <h1 className="font-heading text-4xl font-medium tracking-[-0.03em] text-ink">
        {owner}/{repo}
      </h1>
      <p className="text-ink-dim">The 3D tree for this repository gets built here.</p>
      <Link href="/" className="font-mono text-xs text-ink-dim transition-colors hover:text-ink">
        ← Back home
      </Link>
    </main>
  )
}
