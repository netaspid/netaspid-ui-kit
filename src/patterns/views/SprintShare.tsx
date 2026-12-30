import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Metric breakdown / Team resources. Supply a profile with three objects and three stages. */
export type SprintShareProps = CompositionProps

const definition = {
  name: 'SprintShare',
  group: 'app-sprint',
  title: 'Metric breakdown | Team resources',
  preset: ['split'],
} as const

export function SprintShareView(props: SprintShareProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
