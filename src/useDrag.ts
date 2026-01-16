import { useEffect } from 'react'
import type { Updater } from 'use-immer'
import { setInterpolatedCurrent } from './interpolated'
import type { AppState } from './state'
import { Vec2 } from './vec2'

export function useDrag(setState: Updater<AppState>) {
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
          setInterpolatedCurrent(
            draft.camera,
            draft.camera.current.sub(delta),
          )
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
  }, [setState])
}
