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
      <div className="flex flex-col">
        <div
          className={clsx(
            'h-svh',
            'flex flex-col-reverse',
            'p-4 pb-2',
          )}
        >
          <Card>Test 1</Card>
        </div>
        <div className="flex flex-col gap-4 p-4 pt-2">
          <Card>Test 2</Card>
          <Card>Test 3</Card>
        </div>
      </div>
    </>
  )
}

type CardProps = React.PropsWithChildren<unknown>

function Card({ children }: CardProps) {
  return (
    <div
      className={clsx(
        'bg-white/10',
        'border border-white/20',
        'rounded-lg',
        'p-4',
      )}
    >
      {children}
    </div>
  )
}
