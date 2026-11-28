'use client'

import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { EXAMPLE_REPOS } from '@/lib/site'

export default function ExampleRepos({ className = '' }: { className?: string }) {
  const router = useRouter()

  return (
    <div className={`flex flex-wrap items-center justify-center gap-2 ${className}`}>
      <span className="text-xs text-ink-dim">Try</span>
      {EXAMPLE_REPOS.map(({ owner, repo }, i) => (
        <motion.button
          key={`${owner}/${repo}`}
          whileHover={{ y: -2, rotate: i % 2 === 0 ? -1.5 : 1.5 }}
          onClick={() => router.push(`/reef/${owner}/${repo}`)}
          className="rounded-full bg-foam-shade px-3 py-1 font-mono text-xs text-ink-dim transition-colors hover:text-ink"
        >
          {owner}/{repo}
        </motion.button>
      ))}
    </div>
  )
}