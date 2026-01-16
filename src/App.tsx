import { useImmer } from 'use-immer'
import { type AppState, initState } from './state'

export function App() {
  const [state, setState] = useImmer<AppState>(initState)
  void setState
  return (
    <>
      <div className="fixed top-0 left-0 opacity-50 p-1 text-xs font-mono">
        {state.tick}
      </div>
    </>
  )
}
