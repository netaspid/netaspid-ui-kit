import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Transition matrix / Contracts. Supply a profile with three objects and three stages. */
export type ContractStageMapProps = CompositionProps

const definition = {
  name: 'ContractStageMap',
  group: 'app-contract',
  title: 'Transition matrix | Contracts',
  preset: ['matrix'],
} as const

export function ContractStageMapView(props: ContractStageMapProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
