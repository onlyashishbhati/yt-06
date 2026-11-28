'use client'

import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import * as THREE from 'three'
import { Html, useTexture } from '@react-three/drei'
import { useSelection } from '@/context/SelectionContext'
import { findNodeByPath } from '@/utils/buildTree'
import { assignLeaves, type LeafLayout } from '@/utils/assignLeaves'
import { loadMapleModel, MAPLE_TEXTURES, type MapleModel } from '@/utils/mapleModel'
import { DIM_TINT, HIGHLIGHT, LEAF_TINTS } from '@/utils/theme'
import type { TreeNode } from '@/types/repo'

const noRaycast = () => undefined

interface MapleTreeProps {
  root: TreeNode
  scale: number
  /** When false the tree is purely decorative: no hover, click or labels. */
  interactive?: boolean
}

/**
 * A real sugar maple. Every file in the repository gets one leaf: files in the
 * same folder sit next to each other on the same limbs, hovering a leaf shows
 * the file's name, and clicking it selects the file.
 */
export default function MapleTree({ root, scale, interactive = true }: MapleTreeProps) {
  const [model, setModel] = useState<MapleModel | null>(null)
  const [bark, leaf] = useTexture([...MAPLE_TEXTURES], (loaded) => {
    for (const texture of Array.isArray(loaded) ? loaded : [loaded]) {
      texture.wrapS = texture.wrapT = THREE.RepeatWrapping
      texture.anisotropy = 4
    }
  })

  useEffect(() => {
    let alive = true
    loadMapleModel()
      .then((m) => alive && setModel(m))
      .catch((err) => console.error('Could not load the maple model', err))
    return () => {
      alive = false
    }
  }, [])

  if (!model) return null
  return (
    <group scale={scale}>
      <TreeBody model={model} root={root} bark={bark} leaf={leaf} interactive={interactive} />
    </group>
  )
}

interface TreeBodyProps {
  model: MapleModel
  root: TreeNode
  bark: THREE.Texture
  leaf: THREE.Texture
  interactive: boolean
}

function TreeBody({ model, root, bark, leaf, interactive }: TreeBodyProps) {
  const { selectedPath, setSelectedPath, hoveredPath, setHoveredPath, searchQuery } = useSelection()

  const layout = useMemo(
    () => assignLeaves(root, model.leafMatrices, model.leafCount, model.leafCenter, model.leafDiagonal),
    [root, model],
  )
  const indexByPath = useMemo(() => new Map(layout.files.map((f, i) => [f.path, i])), [layout])
  const tints = useMemo(() => LEAF_TINTS.map((hex) => new THREE.Color(hex)), [])
  const dim = useMemo(() => new THREE.Color(DIM_TINT), [])
  const count = layout.files.length

  const leavesRef = useRef<THREE.InstancedMesh>(null)
  const markersRef = useRef<THREE.InstancedMesh>(null)

  // Place every leaf.
  useLayoutEffect(() => {
    const mesh = leavesRef.current
    if (!mesh) return
    ;(mesh.instanceMatrix.array as Float32Array).set(layout.matrices)
    mesh.instanceMatrix.needsUpdate = true
    mesh.count = count
    mesh.computeBoundingSphere()
  }, [layout, count])

  // Tint leaves by folder; while searching, mute the ones that don't match.
  useLayoutEffect(() => {
    const mesh = leavesRef.current
    if (!mesh) return
    const q = searchQuery.trim().toLowerCase()
    layout.files.forEach((file, i) => {
      mesh.setColorAt(i, q && !file.lowerName.includes(q) ? dim : tints[file.group])
    })
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true
  }, [layout, searchQuery, tints, dim])

  // Leaves that should glow: search matches, and every file inside a selected folder.
  const marked = useMemo(() => {
    const out = new Set<number>()
    const q = searchQuery.trim().toLowerCase()
    if (q) layout.files.forEach((f, i) => f.lowerName.includes(q) && out.add(i))
    if (selectedPath) {
      const node = findNodeByPath(root, selectedPath)
      if (node?.type === 'folder') {
        const prefix = `${selectedPath}/`
        layout.files.forEach((f, i) => f.path.startsWith(prefix) && out.add(i))
      }
    }
    return Array.from(out)
  }, [layout, root, searchQuery, selectedPath])

  useLayoutEffect(() => {
    const mesh = markersRef.current
    if (!mesh) return
    const m = new THREE.Matrix4()
    const r = layout.markerRadius
    marked.forEach((leafIndex, k) => {
      m.makeScale(r, r, r)
      m.setPosition(
        layout.centers[leafIndex * 3],
        layout.centers[leafIndex * 3 + 1],
        layout.centers[leafIndex * 3 + 2],
      )
      mesh.setMatrixAt(k, m)
    })
    mesh.count = marked.length
    mesh.instanceMatrix.needsUpdate = true
  }, [marked, layout])

  useEffect(
    () => () => {
      document.body.style.cursor = 'auto'
    },
    [],
  )

  const selectedIndex = selectedPath ? indexByPath.get(selectedPath) : undefined
  const hoveredIndex = hoveredPath ? indexByPath.get(hoveredPath) : undefined

  return (
    <group>
      {/* Trunk and branches. They block picks on leaves hidden behind them. */}
      <mesh
        geometry={model.stemsGeometry}
        castShadow
        receiveShadow
        onPointerMove={(e) => e.stopPropagation()}
        onClick={(e) => e.stopPropagation()}
      >
        <meshStandardMaterial map={bark} roughness={1} side={THREE.DoubleSide} />
      </mesh>

      {/* One instance per file. */}
      <instancedMesh
        key={`leaves-${count}`}
        ref={leavesRef}
        args={[model.leafGeometry, undefined, Math.max(count, 1)]}
        castShadow
        receiveShadow
        frustumCulled={false}
        onPointerMove={interactive ? (e) => {
          e.stopPropagation()
          const file = e.instanceId === undefined ? undefined : layout.files[e.instanceId]
          if (!file) return
          if (hoveredPath !== file.path) setHoveredPath(file.path)
          document.body.style.cursor = 'pointer'
        } : undefined}
        onPointerOut={interactive ? () => {
          setHoveredPath(null)
          document.body.style.cursor = 'auto'
        } : undefined}
        onClick={interactive ? (e) => {
          e.stopPropagation()
          const file = e.instanceId === undefined ? undefined : layout.files[e.instanceId]
          if (file) setSelectedPath(file.path)
        } : undefined}
      >
        <meshStandardMaterial map={leaf} alphaTest={0.5} side={THREE.DoubleSide} roughness={0.85} />
      </instancedMesh>

      {/* Glow behind search matches / selected folder's files. */}
      <instancedMesh
        key={`markers-${count}`}
        ref={markersRef}
        args={[undefined, undefined, Math.max(count, 1)]}
        frustumCulled={false}
        raycast={noRaycast}
      >
        <icosahedronGeometry args={[1, 1]} />
        <meshBasicMaterial color={HIGHLIGHT} transparent opacity={0.4} depthWrite={false} />
      </instancedMesh>

      {interactive && selectedIndex !== undefined && <LeafCallout layout={layout} index={selectedIndex} selected />}
      {interactive && hoveredIndex !== undefined && hoveredIndex !== selectedIndex && (
        <LeafCallout layout={layout} index={hoveredIndex} />
      )}
    </group>
  )
}

function LeafCallout({ layout, index, selected = false }: { layout: LeafLayout; index: number; selected?: boolean }) {
  const file = layout.files[index]
  const x = layout.centers[index * 3]
  const y = layout.centers[index * 3 + 1]
  const z = layout.centers[index * 3 + 2]

  return (
    <group position={[x, y, z]}>
      <mesh raycast={noRaycast} renderOrder={5}>
        <icosahedronGeometry args={[layout.markerRadius * 1.2, 1]} />
        <meshBasicMaterial color={HIGHLIGHT} transparent opacity={selected ? 0.8 : 0.6} depthWrite={false} />
      </mesh>
      <Html center zIndexRange={[30, 0]} style={{ pointerEvents: 'none' }}>
        <div
          className={`pointer-events-none max-w-64 -translate-y-9 select-none truncate whitespace-nowrap rounded-full border px-3 py-1 font-mono text-xs text-ink shadow-[0_6px_16px_-8px_rgba(8,32,44,0.55)] ${
            selected ? 'border-ink bg-white' : 'border-foam-line bg-white'
          }`}
        >
          {file.name}
        </div>
      </Html>
    </group>
  )
}