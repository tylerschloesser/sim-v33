import { Vec2 } from './vec2'

export function parseChunkId(chunkId: string): Vec2 {
  const [x, y] = chunkId.split(',')
  return new Vec2(parseInt(x), parseInt(y))
}
