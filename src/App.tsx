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
      <div className={clsx('flex')}>
        <div className="flex-1"></div>
        <div className="flex-2">
          <div className="flex flex-col">
            <div className="h-[75svh]"></div>
            <div className={clsx('flex flex-col')}>
              <CardGroup>
                <Card>Test 1.1</Card>
                <Card>Test 1.2</Card>
                <Card>Test 1.3</Card>
                <Card>Test 1.4</Card>
              </CardGroup>
            </div>
            <div className="h-[75svh]"></div>
          </div>
        </div>
      </div>
    </>
  )
}

type CardGroupProps = React.PropsWithChildren<unknown>

function CardGroup({ children }: CardGroupProps) {
  return (
    <div
      className={clsx(
        'overflow-scroll',
        'snap-x snap-mandatory',
        'flex',
        'h-[25svh]',
        'p-4',
      )}
    >
      {children}
    </div>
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
        'w-full shrink-0',
        'p-4',
        'snap-start',
      )}
    >
      {children}
    </div>
  )
}
