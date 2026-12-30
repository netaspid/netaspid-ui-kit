import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Analytics dashboard / Banking. Supply a profile with three objects and three stages. */
export type AccountSignalProps = CompositionProps

const definition = {
  name: 'AccountSignal',
  group: 'app-account',
  title: 'Analytics dashboard | Banking',
  preset: ['trend'],
} as const

export function AccountSignalView(props: AccountSignalProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
