import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Completeness check / Printing. Supply a profile with three objects and three stages. */
export type PrintChecklistProps = CompositionProps

const definition = {
  name: 'PrintChecklist',
  group: 'app-print',
  title: 'Completeness check | Printing',
  preset: ['quality'],
} as const

export function PrintChecklistView(props: PrintChecklistProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
