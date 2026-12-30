import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Completeness check / Data markup. Supply a profile with three objects and three stages. */
export type DatasetChecklistProps = CompositionProps

const definition = {
  name: 'DatasetChecklist',
  group: 'app-dataset',
  title: 'Completeness check | Data markup',
  preset: ['quality'],
} as const

export function DatasetChecklistView(props: DatasetChecklistProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
