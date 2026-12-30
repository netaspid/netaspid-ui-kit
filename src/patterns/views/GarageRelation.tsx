import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Related item / Autoservice. Supply a profile with three objects and three stages. */
export type GarageRelationProps = CompositionProps

const definition = {
  name: 'GarageRelation',
  group: 'app-garage',
  title: 'Related item | Autoservice',
  preset: ['relation'],
} as const

export function GarageRelationView(props: GarageRelationProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
