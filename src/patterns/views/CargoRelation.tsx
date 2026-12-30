import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Related item / Transportation. Supply a profile with three objects and three stages. */
export type CargoRelationProps = CompositionProps

const definition = {
  name: 'CargoRelation',
  group: 'app-cargo',
  title: 'Related item | Transportation',
  preset: ['relation'],
} as const

export function CargoRelationView(props: CargoRelationProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
