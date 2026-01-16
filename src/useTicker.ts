import { useCallback, useRef } from 'react'
import invariant from 'tiny-invariant'
import type { Updater } from 'use-immer'
import { TICK_INTERVAL } from './constants'
import type { AppState } from './state'
import { tick } from './tick'
import { useRaf } from './useRaf'

export function useTicker(
  setState: Updater<AppState>,
): void {
  const tickAccRef = useRef<number>(0)

  const rafCallback = useCallback(
    (dt: number) => {
      tickAccRef.current += dt
      while (tickAccRef.current >= TICK_INTERVAL) {
        tickAccRef.current -= TICK_INTERVAL
        invariant(tickAccRef.current >= 0)
        setState(tick)
      }
    },
    [setState],
  )

  useRaf(rafCallback)

  void setState
}
