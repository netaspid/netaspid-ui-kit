import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Completeness check / Contracts. Supply a profile with three objects and three stages. */
export type ContractChecklistProps = CompositionProps

const definition = {
  name: 'ContractChecklist',
  group: 'app-contract',
  title: 'Completeness check | Contracts',
  preset: ['quality'],
} as const

export function ContractChecklistView(props: ContractChecklistProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
