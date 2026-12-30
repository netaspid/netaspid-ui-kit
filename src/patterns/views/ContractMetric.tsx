import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Period indicator / Contracts. Supply a profile with three objects and three stages. */
export type ContractMetricProps = CompositionProps

const definition = {
  name: 'ContractMetric',
  group: 'app-contract',
  title: 'Period indicator | Contracts',
  preset: ['metric'],
} as const

export function ContractMetricView(props: ContractMetricProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
