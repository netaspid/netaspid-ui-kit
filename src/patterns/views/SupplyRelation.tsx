import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Related item / Procurement. Supply a profile with three objects and three stages. */
export type SupplyRelationProps = CompositionProps

const definition = {
  name: 'SupplyRelation',
  group: 'app-supply',
  title: 'Related item | Procurement',
  preset: ['relation'],
} as const

export function SupplyRelationView(props: SupplyRelationProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
