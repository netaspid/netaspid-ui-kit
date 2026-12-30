import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Related item / Photo studios. Supply a profile with three objects and three stages. */
export type StudioRelationProps = CompositionProps

const definition = {
  name: 'StudioRelation',
  group: 'app-studio',
  title: 'Related item | Photo studios',
  preset: ['relation'],
} as const

export function StudioRelationView(props: StudioRelationProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
