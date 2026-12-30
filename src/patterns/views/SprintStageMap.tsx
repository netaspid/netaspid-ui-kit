import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Transition matrix / Team resources. Supply a profile with three objects and three stages. */
export type SprintStageMapProps = CompositionProps

const definition = {
  name: 'SprintStageMap',
  group: 'app-sprint',
  title: 'Transition matrix | Team resources',
  preset: ['matrix'],
} as const

export function SprintStageMapView(props: SprintStageMapProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
