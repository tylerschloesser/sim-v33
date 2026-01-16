import type { AppState } from './state'

export function tick(draft: AppState): AppState {
  draft.tick += 1
  return draft
}
