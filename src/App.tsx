import { useImmer } from 'use-immer'
import { AppCanvas } from './AppCanvas'
import { type AppState, initState } from './state'
import { useDrag } from './useDrag'
import { useInterpolate } from './useInterpolate'
import { useTicker } from './useTicker'
import { useVoidTouchstart } from './useVoidTouchstart'

export function App() {
  const [state, setState] = useImmer<AppState>(initState)

  useDrag(setState)
  useInterpolate(setState)
  useTicker(setState)

  useVoidTouchstart()

  return (
    <>
      <div className="fixed top-0 left-0 opacity-50 p-1 text-xs font-mono">
        {state.tick}
      </div>
      <AppCanvas state={state} />
    </>
  )
}
