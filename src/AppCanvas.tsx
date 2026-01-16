import { ChunkContainer } from './ChunkContainer'
import type { AppState } from './state'

interface AppCanvasProps {
  state: AppState
}

export function AppCanvas({ state }: AppCanvasProps) {
  const { x: tx, y: ty } = state.viewport
    .div(2)
    .sub(state.camera.current)
  const transform = `translate(${tx}, ${ty})`

  return (
    <svg width={state.viewport.x} height={state.viewport.y}>
      <g transform={transform}>
        {Object.values(state.chunks).map((chunk) => (
          <ChunkContainer key={chunk.id} chunk={chunk} />
        ))}
      </g>
    </svg>
  )
}
