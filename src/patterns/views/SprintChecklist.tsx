import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Completeness check / Team resources. Supply a profile with three objects and three stages. */
export type SprintChecklistProps = CompositionProps

const definition = {
  name: 'SprintChecklist',
  group: 'app-sprint',
  title: 'Completeness check | Team resources',
  preset: ['quality'],
} as const

export function SprintChecklistView(props: SprintChecklistProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
