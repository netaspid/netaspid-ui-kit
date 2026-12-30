import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Structure / Team resources. Supply a profile with three objects and three stages. */
export type SprintCapacitySegmentsProps = CompositionProps & NavigationProps

const definition = {
  name: 'SprintCapacitySegments',
  group: 'app-sprint',
  title: 'Structure | Team resources',
  preset: ['special3'],
} as const

export function SprintCapacitySegmentsView(props: SprintCapacitySegmentsProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
