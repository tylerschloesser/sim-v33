import {
  initInterpolated,
  type Interpolated,
} from './interpolated'
import { Vec2 } from './vec2'

export interface Node {
  position: Vec2
  radius: number
}

interface Tile {
  color: string
}

type ChunkId = `${number},${number}`

interface Chunk {
  tiles: Tile[]
}

export interface AppState {
  tick: number
  viewport: Vec2
  camera: Interpolated<Vec2>
  cursor: Interpolated<Vec2>
  drag: {
    pointerId: number
    prev: Vec2
  } | null
  nodes: Node[]
  chunks: Record<ChunkId, Chunk>
}

export function initState(): AppState {
  const nodes = [
    {
      position: new Vec2(0, 0),
      radius: 40,
    },
    {
      position: new Vec2(200, 0),
      radius: 40,
    },
    {
      position: new Vec2(-200, 0),
      radius: 40,
    },
  ]
  const state: AppState = {
    tick: 0,
    viewport: new Vec2(
      window.innerWidth,
      window.innerHeight,
    ),
    camera: initInterpolated(Vec2.ZERO),
    cursor: initInterpolated(Vec2.ZERO),
    drag: null,
    nodes,
    chunks: {},
  }

  return state
}
