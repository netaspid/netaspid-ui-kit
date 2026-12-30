import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Related item / Fleet management. Supply a profile with three objects and three stages. */
export type FleetRelationProps = CompositionProps

const definition = {
  name: 'FleetRelation',
  group: 'app-fleet',
  title: 'Related item | Fleet management',
  preset: ['relation'],
} as const

export function FleetRelationView(props: FleetRelationProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
