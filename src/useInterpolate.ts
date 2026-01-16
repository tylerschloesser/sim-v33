import { useCallback } from 'react'
import invariant from 'tiny-invariant'
import type { Updater } from 'use-immer'
import type { Interpolated } from './interpolated'
import type { AppState } from './state'
import { useRaf } from './useRaf'
import { Vec2 } from './vec2'

const INTERP_THRESHOLD = 1e-4
const INTERP_EXP = 1.6
const INTERP_SCALE = 0.8

function interpolateVec2(
  interpolated: Interpolated<Vec2>,
  dt: number,
) {
  if (interpolated.current.isEqual(interpolated.target)) {
    return
  }

  const delta = interpolated.target.sub(
    interpolated.current,
  )
  const distance = delta.length()
  if (distance < INTERP_THRESHOLD) {
    interpolated.current = interpolated.target
    return
  }

  const norm = delta.normalize()

  interpolated.current = interpolated.current.add(
    norm.mul(
      (Math.pow(1 + distance, INTERP_EXP) - 1) *
        (dt / 1000) *
        INTERP_SCALE,
    ),
  )
}

export function useInterpolate(
  setState: Updater<AppState>,
) {
  const rafCallback = useCallback(
    (dt: number) => {
      setState((draft) => {
        invariant(draft.camera.current instanceof Vec2)
        interpolateVec2(draft.camera, dt)

        invariant(draft.cursor.current instanceof Vec2)
        interpolateVec2(draft.cursor, dt)
      })
    },
    [setState],
  )
  useRaf(rafCallback)
}
