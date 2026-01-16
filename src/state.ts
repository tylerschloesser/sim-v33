import { Vec2 } from './vec2'

export interface AppState {
  viewport: Vec2
}

export function initState(): AppState {
  return {
    viewport: new Vec2(
      window.innerWidth,
      window.innerHeight,
    ),
  }
}
