import { useImmer } from 'use-immer'
import { type AppState, initState } from './state'

export function App() {
  const [state, setState] = useImmer<AppState>(initState)
  void setState

  const { x: tx, y: ty } = state.viewport
    .div(2)
    .sub(state.camera)
  const transform = `translate(${tx}, ${ty})`

  return (
    <svg width={state.viewport.x} height={state.viewport.y}>
      <g transform={transform}>
        <circle
          cx={0}
          cy={0}
          r="40"
          stroke="black"
          strokeWidth="3"
          fill="red"
        />
      </g>
    </svg>
  )
}
