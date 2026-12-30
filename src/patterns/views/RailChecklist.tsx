import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Completeness check / The railway. Supply a profile with three objects and three stages. */
export type RailChecklistProps = CompositionProps

const definition = {
  name: 'RailChecklist',
  group: 'app-rail',
  title: 'Completeness check | The railway',
  preset: ['quality'],
} as const

export function RailChecklistView(props: RailChecklistProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
