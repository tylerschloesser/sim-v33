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
  nodes: {
    position: Vec2
    radius: number
  }[]
}

export function initState(): AppState {
  const nodes = [
    {
      position: new Vec2(0, 0),
      radius: 40,
    },
    {
      position: new Vec2(200, 0),
      radius: 40,
    },
    {
      position: new Vec2(-200, 0),
      radius: 40,
    },
  ]
  return {
    viewport: new Vec2(
      window.innerWidth,
      window.innerHeight,
    ),
    camera: initInterpolated(Vec2.ZERO),
    drag: null,
    nodes,
  }
}
