import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Threshold check / Contracts. Supply a profile with three objects and three stages. */
export type ContractThresholdProps = CompositionProps

const definition = {
  name: 'ContractThreshold',
  group: 'app-contract',
  title: 'Threshold check | Contracts',
  preset: ['limit'],
} as const

export function ContractThresholdView(props: ContractThresholdProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
