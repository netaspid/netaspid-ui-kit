import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Completeness check / The power grid. Supply a profile with three objects and three stages. */
export type GridChecklistProps = CompositionProps

const definition = {
  name: 'GridChecklist',
  group: 'app-grid',
  title: 'Completeness check | The power grid',
  preset: ['quality'],
} as const

export function GridChecklistView(props: GridChecklistProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
