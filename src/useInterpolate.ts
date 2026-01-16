import { useEffect } from 'react'
import type { Updater } from 'use-immer'
import type { AppState } from './state'

export function useInterpolate(
  setState: Updater<AppState>,
) {
  void setState
  useEffect(() => {}, [])
}
