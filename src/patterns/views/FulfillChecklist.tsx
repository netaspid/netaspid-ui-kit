import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Completeness check / Warehouse and equipment. Supply a profile with three objects and three stages. */
export type FulfillChecklistProps = CompositionProps

const definition = {
  name: 'FulfillChecklist',
  group: 'app-fulfill',
  title: 'Completeness check | Warehouse and equipment',
  preset: ['quality'],
} as const

export function FulfillChecklistView(props: FulfillChecklistProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
