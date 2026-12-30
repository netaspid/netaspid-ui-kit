import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Item lookup / Parking. Supply a profile with three objects and three stages. */
export type ParkingLookupProps = CompositionProps

const definition = {
  name: 'ParkingLookup',
  group: 'app-parking',
  title: 'Item lookup | Parking',
  preset: ['finder'],
} as const

export function ParkingLookupView(props: ParkingLookupProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
