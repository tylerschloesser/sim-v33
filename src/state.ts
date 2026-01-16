import {
  initInterpolated,
  type Interpolated,
} from './interpolated'
import { Vec2 } from './vec2'

export interface AppState {
  viewport: Vec2
  camera: Interpolated<Vec2>
  drag: {
    pointerId: number
    prev: Vec2
  } | null
}

export function initState(): AppState {
  return {
    viewport: new Vec2(
      window.innerWidth,
      window.innerHeight,
    ),
    camera: initInterpolated(Vec2.ZERO),
    drag: null,
  }
}
