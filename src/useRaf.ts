import { useEffect, useRef } from 'react'
import invariant from 'tiny-invariant'

export function useRaf(
  callback: (dt: number) => void,
): void {
  const handle = useRef<number | null>(null)
  const lastFrameTime = useRef<number | null>(null)
  useEffect(() => {
    function wrapper(time: number) {
      let dt = 0
      if (lastFrameTime.current !== null) {
        invariant(time >= lastFrameTime.current)
        dt = time - lastFrameTime.current
      }
      lastFrameTime.current = time
      callback(dt)
      handle.current = self.requestAnimationFrame(wrapper)
    }
    handle.current = self.requestAnimationFrame(wrapper)
    return () => {
      if (handle.current !== null) {
        self.cancelAnimationFrame(handle.current)
      }
    }
  }, [callback])
}
