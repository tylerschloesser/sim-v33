import { useEventListener } from 'ahooks'

export function useVoidTouchstart() {
  useEventListener(
    'touchstart',
    (e) => {
      e.preventDefault()
    },
    { passive: false },
  )
}
