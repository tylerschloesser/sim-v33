import { useEffect } from 'react'
import { useImmer } from 'use-immer'
import { type AppState, initState } from './state'

export function App() {
  const [state, setState] = useImmer<AppState>(initState)
  void setState

  const { x: tx, y: ty } = state.viewport
    .div(2)
    .sub(state.camera)
  const transform = `translate(${tx}, ${ty})`

  useEffect(() => {
    function onWheel(e: WheelEvent) {
      e.preventDefault()
      setState((draft) => {
        draft.camera = draft.camera.add({
          x: e.deltaX,
          y: e.deltaY,
        })
      })
    }

    window.addEventListener('wheel', onWheel, {
      passive: false,
    })

    return () => {
      window.removeEventListener('wheel', onWheel)
    }
  }, [])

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
