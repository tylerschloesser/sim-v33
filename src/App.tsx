import { useEffect } from 'react'
import { useImmer } from 'use-immer'
import { type AppState, initState } from './state'
import { Vec2 } from './vec2'

export function App() {
  const [state, setState] = useImmer<AppState>(initState)
  void setState

  const { x: tx, y: ty } = state.viewport
    .div(2)
    .sub(state.camera)
  const transform = `translate(${tx}, ${ty})`

  useEffect(() => {
    const controller = new AbortController()
    const { signal } = controller

    function onPointerMove(e: PointerEvent) {
      e.preventDefault()
      setState((draft) => {
        if (!(e.buttons & 1)) {
          return
        }
        const position = new Vec2(e.clientX, e.clientY)
        if (!draft.drag) {
          draft.drag = {
            pointerId: e.pointerId,
            prev: position,
          }
        } else if (draft.drag.pointerId === e.pointerId) {
          const delta = position.sub(draft.drag.prev)
          draft.camera = draft.camera.sub(delta)
          draft.drag.prev = position
        }
      })
    }

    function onPointerUp(e: PointerEvent) {
      e.preventDefault()
      setState((draft) => {
        if (draft.drag?.pointerId === e.pointerId) {
          draft.drag = null
        }
      })
    }

    // prettier-ignore
    {
      window.addEventListener('pointermove', onPointerMove, { signal })
      window.addEventListener('pointerup', onPointerUp, { signal })
      window.addEventListener('pointercancel', onPointerUp, { signal })
    }

    return () => {
      controller.abort()
    }
  }, [])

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
    </svg>
  )
}
