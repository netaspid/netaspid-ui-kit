import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Related item / Parking. Supply a profile with three objects and three stages. */
export type ParkingRelationProps = CompositionProps

const definition = {
  name: 'ParkingRelation',
  group: 'app-parking',
  title: 'Related item | Parking',
  preset: ['relation'],
} as const

export function ParkingRelationView(props: ParkingRelationProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
