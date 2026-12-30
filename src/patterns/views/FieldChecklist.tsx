import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Completeness check / On-site service. Supply a profile with three objects and three stages. */
export type FieldChecklistProps = CompositionProps

const definition = {
  name: 'FieldChecklist',
  group: 'app-field',
  title: 'Completeness check | On-site service',
  preset: ['quality'],
} as const

export function FieldChecklistView(props: FieldChecklistProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
