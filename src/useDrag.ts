import { useEffect } from 'react'
import invariant from 'tiny-invariant'
import type { Updater } from 'use-immer'
import type { AppState, Node } from './state'
import { Vec2 } from './vec2'

function getClosestNode(nodes: Node[], target: Vec2): Node {
  const firstNode = nodes[0]
  invariant(firstNode)
  let closestNode = firstNode
  let closestDistance = firstNode.position
    .sub(target)
    .length()
  for (let i = 1; i < nodes.length; i++) {
    const node = nodes[i]
    const distance = node.position.sub(target).length()
    if (distance < closestDistance) {
      closestNode = node
      closestDistance = distance
    }
  }
  return closestNode
}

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
          {
            const delta = position.sub(draft.drag.prev)
            draft.camera.target = draft.camera.current =
              draft.camera.current.sub(delta)
            draft.drag.prev = position
          }

          {
            const closestNode = getClosestNode(
              draft.nodes,
              draft.camera.current,
            )
            const delta = draft.camera.target.sub(
              closestNode.position,
            )

            draft.cursor.target = closestNode.position.add(
              delta.mul(0.25),
            )
          }
        }
      })
    }

    function onPointerUp(e: PointerEvent) {
      e.preventDefault()
      setState((draft) => {
        if (draft.drag?.pointerId === e.pointerId) {
          const closestNode = getClosestNode(
            draft.nodes,
            draft.camera.current,
          )
          draft.camera.target = closestNode.position
          draft.cursor.target = closestNode.position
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
