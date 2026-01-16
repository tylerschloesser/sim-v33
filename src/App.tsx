import { useImmer } from 'use-immer'
import { type AppState, initState } from './state'

export function App() {
  const [state, setState] = useImmer<AppState>(initState)
  void setState
  return (
    <svg width={state.viewport.x} height={state.viewport.y}>
      <circle
        cx={state.viewport.x / 2}
        cy={state.viewport.y / 2}
        r="40"
        stroke="black"
        strokeWidth="3"
        fill="red"
      />
    </svg>
  )
}
