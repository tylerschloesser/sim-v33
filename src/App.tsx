import clsx from 'clsx'
import { useImmer } from 'use-immer'
import { type AppState, initState } from './state'
import { useTicker } from './useTicker'

export function App() {
  const [state, setState] = useImmer<AppState>(initState)
  useTicker(setState)
  return (
    <>
      <div className="fixed top-0 left-0 opacity-50 p-1 text-xs font-mono">
        {state.tick}
      </div>
      <div className={clsx('w-dvw h-dvh')}>Test</div>
    </>
  )
}
