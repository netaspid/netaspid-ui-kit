import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Related item / Rental of equipment. Supply a profile with three objects and three stages. */
export type RentalRelationProps = CompositionProps

const definition = {
  name: 'RentalRelation',
  group: 'app-rental',
  title: 'Related item | Rental of equipment',
  preset: ['relation'],
} as const

export function RentalRelationView(props: RentalRelationProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
