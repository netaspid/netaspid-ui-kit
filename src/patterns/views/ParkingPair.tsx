import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Record comparison / Parking. Supply a profile with three objects and three stages. */
export type ParkingPairProps = CompositionProps

const definition = {
  name: 'ParkingPair',
  group: 'app-parking',
  title: 'Record comparison | Parking',
  preset: ['compare'],
} as const

export function ParkingPairView(props: ParkingPairProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
