import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Completeness check / Procurement. Supply a profile with three objects and three stages. */
export type SupplyChecklistProps = CompositionProps

const definition = {
  name: 'SupplyChecklist',
  group: 'app-supply',
  title: 'Completeness check | Procurement',
  preset: ['quality'],
} as const

export function SupplyChecklistView(props: SupplyChecklistProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
