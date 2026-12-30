import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Completeness check / Restaurant. Supply a profile with three objects and three stages. */
export type TableChecklistProps = CompositionProps

const definition = {
  name: 'TableChecklist',
  group: 'app-table',
  title: 'Completeness check | Restaurant',
  preset: ['quality'],
} as const

export function TableChecklistView(props: TableChecklistProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
