import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Related item / Team resources. Supply a profile with three objects and three stages. */
export type SprintRelationProps = CompositionProps

const definition = {
  name: 'SprintRelation',
  group: 'app-sprint',
  title: 'Related item | Team resources',
  preset: ['relation'],
} as const

export function SprintRelationView(props: SprintRelationProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
