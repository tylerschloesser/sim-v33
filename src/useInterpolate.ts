import { useCallback } from 'react'
import type { Updater } from 'use-immer'
import type { AppState } from './state'
import { useRaf } from './useRaf'

export function useInterpolate(
  setState: Updater<AppState>,
) {
  const rafCallback = useCallback(
    (dt: number) => {
      console.log(dt)
    },
    [setState],
  )
  useRaf(rafCallback)
}
