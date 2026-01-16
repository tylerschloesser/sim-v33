import { memo } from 'react'
import { CHUNK_SIZE, TILE_SIZE } from './constants'
import type { Chunk } from './state'
import { parseChunkId } from './util'

export interface ChunkContainerProps {
  chunk: Chunk
}

export const ChunkContainer = memo(function ChunkContainer({
  chunk,
}: ChunkContainerProps) {
  const position = parseChunkId(chunk.id)
  const translate = position.mul(TILE_SIZE * CHUNK_SIZE)
  const transform = `translate(${translate.x}px, ${translate.y}px)`
  return (
    <g style={{ transform }}>
      {chunk.tiles.map((tile, index) => {
        const x = index % CHUNK_SIZE
        const y = Math.floor(index / CHUNK_SIZE)
        return (
          <rect
            key={index}
            x={x * TILE_SIZE}
            y={y * TILE_SIZE}
            width={TILE_SIZE}
            height={TILE_SIZE}
            fill={tile.color}
          />
        )
      })}
    </g>
  )
})
