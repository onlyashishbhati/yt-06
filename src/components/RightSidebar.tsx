'use client'

import { Folder, File } from 'lucide-react'
import Panel from './Panel'
import StatRow from './StatRow'
import { useSelection } from '@/context/SelectionContext'
import { findNodeByPath } from '@/utils/buildTree'
import { subtreeStats, depthOf, fileExtension } from '@/utils/nodeInfo'
import { formatBytes } from '@/utils/format'
import type { TreeNode } from '@/types/repo'

export default function RightSidebar({ root }: { root: TreeNode }) {
  const { selectedPath, setSelectedPath } = useSelection()

  if (!selectedPath) {
    return (
      <div className="flex h-full flex-col items-center justify-center gap-2 p-6 text-center">
        <p className="text-sm text-ink-dim">Click a leaf to see that file’s details here.</p>
      </div>
    )
  }

  const node = findNodeByPath(root, selectedPath)
  if (!node) return null

  const stats = node.type === 'folder' ? subtreeStats(node) : null

  return (
    <div data-lenis-prevent className="flex h-full flex-col gap-4 overflow-y-auto p-4">
      <Panel className="p-4">
        <div className="flex items-center gap-2">
          {stats ? <Folder size={16} className="text-coral" /> : <File size={16} className="text-teal" />}
          <p className="font-heading text-base font-semibold text-ink">{node.name}</p>
        </div>
        <p className="mt-1 break-all font-mono text-xs text-ink-dim">/{node.path || node.name}</p>

        <div className="mt-3 border-t border-foam-line pt-2">
          {stats ? (
            <>
              <StatRow label="Files" value={stats.files} />
              <StatRow label="Subfolders" value={stats.folders} />
              <StatRow label="Depth" value={depthOf(node)} />
              <StatRow label="Size (est.)" value={formatBytes(stats.size)} />
            </>
          ) : (
            <>
              <StatRow label="Type" value={fileExtension(node.name)} />
              <StatRow label="Depth" value={depthOf(node)} />
              <StatRow label="Size" value={formatBytes(node.size)} />
            </>
          )}
        </div>
      </Panel>

      <button onClick={() => setSelectedPath(null)} className="self-start font-mono text-xs text-ink-dim hover:text-teal">
        clear selection
      </button>
    </div>
  )
}
