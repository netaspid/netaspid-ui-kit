import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Analytics dashboard / Contracts. Supply a profile with three objects and three stages. */
export type ContractSignalProps = CompositionProps

const definition = {
  name: 'ContractSignal',
  group: 'app-contract',
  title: 'Analytics dashboard | Contracts',
  preset: ['trend'],
} as const

export function ContractSignalView(props: ContractSignalProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
