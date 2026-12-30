import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Metric breakdown / Contracts. Supply a profile with three objects and three stages. */
export type ContractShareProps = CompositionProps

const definition = {
  name: 'ContractShare',
  group: 'app-contract',
  title: 'Metric breakdown | Contracts',
  preset: ['split'],
} as const

export function ContractShareView(props: ContractShareProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
