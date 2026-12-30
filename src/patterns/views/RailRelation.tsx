import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Related item / The railway. Supply a profile with three objects and three stages. */
export type RailRelationProps = CompositionProps

const definition = {
  name: 'RailRelation',
  group: 'app-rail',
  title: 'Related item | The railway',
  preset: ['relation'],
} as const

export function RailRelationView(props: RailRelationProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
