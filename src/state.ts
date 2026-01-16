import { CHUNK_SIZE } from './constants'
import {
  initInterpolated,
  type Interpolated,
} from './interpolated'
import { Vec2 } from './vec2'

export interface Node {
  position: Vec2
  radius: number
}

export interface Tile {
  color: string
}

export type ChunkId = `${number},${number}`

export interface Chunk {
  id: ChunkId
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

  initChunks(state)

  return state
}

function initChunks(state: AppState) {
  const id: ChunkId = `0,0`

  const tiles: Tile[] = new Array(CHUNK_SIZE ** 2)

  for (let y = 0; y < CHUNK_SIZE; y++) {
    for (let x = 0; x < CHUNK_SIZE; x++) {
      const index = y * CHUNK_SIZE + x
      const isEven = (x + y) % 2 === 0
      tiles[index] = {
        color: isEven ? '#ddd' : '#bbb',
      }
    }
  }

  state.chunks[id] = {
    id,
    tiles,
  }
}
