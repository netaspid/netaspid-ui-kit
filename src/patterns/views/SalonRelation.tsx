import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Related item / Salons and services. Supply a profile with three objects and three stages. */
export type SalonRelationProps = CompositionProps

const definition = {
  name: 'SalonRelation',
  group: 'app-salon',
  title: 'Related item | Salons and services',
  preset: ['relation'],
} as const

export function SalonRelationView(props: SalonRelationProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
