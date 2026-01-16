import { useEffect } from 'react'
import invariant from 'tiny-invariant'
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
          const firstNode = draft.nodes[0]
          invariant(firstNode)
          const closestNode = {
            node: firstNode,
            distance: firstNode.position
              .sub(draft.camera.current)
              .length(),
          }
          for (let i = 1; i < draft.nodes.length; i++) {
            const node = draft.nodes[i]
            const distance = node.position
              .sub(draft.camera.current)
              .length()
            if (distance < closestNode.distance) {
              closestNode.node = node
              closestNode.distance = distance
            }
          }
          setInterpolatedCurrent(
            draft.camera,
            closestNode.node.position,
          )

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
