import type { ReactNode } from 'react'
import { Star, GitFork, Eye, CircleAlert, ScrollText, Shield, Clock } from 'lucide-react'
import Panel from './Panel'
import StatRow from './StatRow'
import LanguageBars from './LanguageBars'
import { formatNumber, formatBytes, timeAgo, repoAge } from '@/utils/format'
import type { GithubCommit, GithubContributor, GithubRepo, Languages, TreeStats } from '@/types/repo'

function SectionTitle({ children }: { children: ReactNode }) {
  return <h3 className="mb-3 font-mono text-xs uppercase tracking-wider text-ink-dim">{children}</h3>
}

interface LeftSidebarProps {
  repo: GithubRepo
  stats: TreeStats
  languages: Languages
  contributors: GithubContributor[]
  commits: GithubCommit[]
  readme: string | null
}

export default function LeftSidebar({ repo, stats, languages, contributors, commits, readme }: LeftSidebarProps) {
  return (
    <div data-lenis-prevent className="flex h-full flex-col gap-4 overflow-y-auto p-4">
      <Panel className="p-4">
        <p className="font-heading text-lg font-semibold text-ink">{repo.name}</p>
        {repo.description && <p className="mt-1 text-sm leading-relaxed text-ink-dim">{repo.description}</p>}
        <div className="mt-3 border-t border-foam-line pt-2">
          <StatRow icon={Star} label="Stars" value={formatNumber(repo.stargazers_count)} />
          <StatRow icon={GitFork} label="Forks" value={formatNumber(repo.forks_count)} />
          <StatRow icon={Eye} label="Watchers" value={formatNumber(repo.subscribers_count ?? 0)} />
          <StatRow icon={CircleAlert} label="Open issues" value={formatNumber(repo.open_issues_count)} />
        </div>
      </Panel>

      <Panel className="p-4">
        <SectionTitle>Vital signs</SectionTitle>
        <StatRow label="Main language" value={repo.language ?? '—'} />
        <StatRow icon={Clock} label="Age" value={repoAge(repo.created_at)} />
        <StatRow label="Last push" value={timeAgo(repo.pushed_at)} />
        <StatRow icon={ScrollText} label="README" value={readme ? 'Yes' : 'No'} />
        <StatRow icon={Shield} label="License" value={repo.license?.spdx_id ?? 'None'} />
      </Panel>

      <Panel className="p-4">
        <SectionTitle>Language mix</SectionTitle>
        <LanguageBars languages={languages} />
      </Panel>

      <Panel className="p-4">
        <SectionTitle>Survey numbers</SectionTitle>
        <StatRow label="Files" value={formatNumber(stats.files)} />
        <StatRow label="Folders" value={formatNumber(stats.folders)} />
        <StatRow label="Deepest level" value={stats.maxDepth} />
        <StatRow label="Busiest folder" value={stats.largestFolder.path || '/'} />
        <StatRow label="Total size (est.)" value={formatBytes(stats.totalSize)} />
      </Panel>

      {contributors.length > 0 && (
        <Panel className="p-4">
          <SectionTitle>The crew</SectionTitle>
          <div className="flex flex-wrap gap-2">
            {contributors.slice(0, 10).map((c) => (
              <img key={c.id} src={c.avatar_url} alt={c.login} title={c.login} className="h-8 w-8 rounded-full border border-foam-line" />
            ))}
          </div>
        </Panel>
      )}

      {commits.length > 0 && (
        <Panel className="p-4">
          <SectionTitle>Latest commits</SectionTitle>
          <ul className="flex flex-col gap-3">
            {commits.slice(0, 6).map((c) => (
              <li key={c.sha} className="border-l border-coral pl-3">
                <p className="line-clamp-2 text-sm text-ink">{c.commit.message.split('\n')[0]}</p>
                <p className="mt-0.5 font-mono text-xs text-ink-dim">{c.commit.author?.name} · {timeAgo(c.commit.author?.date)}</p>
              </li>
            ))}
          </ul>
        </Panel>
      )}
    </div>
  )
}
