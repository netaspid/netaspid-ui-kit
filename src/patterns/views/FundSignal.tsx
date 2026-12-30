import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Analytics dashboard / Charity. Supply a profile with three objects and three stages. */
export type FundSignalProps = CompositionProps

const definition = {
  name: 'FundSignal',
  group: 'app-fund',
  title: 'Analytics dashboard | Charity',
  preset: ['trend'],
} as const

export function FundSignalView(props: FundSignalProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
