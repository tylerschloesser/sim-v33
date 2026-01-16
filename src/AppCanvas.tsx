import type { AppState } from './state'

interface AppCanvasProps {
  state: AppState
}

export function AppCanvas({ state }: AppCanvasProps) {
  const { x: tx, y: ty } = state.viewport
    .div(2)
    .sub(state.camera.current)
  const transform = `translate(${tx}, ${ty})`
  const { nodes } = state

  return (
    <svg width={state.viewport.x} height={state.viewport.y}>
      <g transform={transform}>
        {nodes.map((node, index) => (
          <circle
            key={index}
            cx={node.position.x}
            cy={node.position.y}
            r={node.radius}
            stroke="black"
            strokeWidth="3"
            fill="red"
          />
        ))}
      </g>
      <circle
        cx={state.viewport.x / 2}
        cy={state.viewport.y / 2}
        r={50}
        stroke="blue"
        strokeWidth="3"
        fill="transparent"
      />
    </svg>
  )
}
