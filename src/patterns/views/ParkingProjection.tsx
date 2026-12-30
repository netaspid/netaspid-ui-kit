import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Period forecast / Parking. Supply a profile with three objects and three stages. */
export type ParkingProjectionProps = CompositionProps

const definition = {
  name: 'ParkingProjection',
  group: 'app-parking',
  title: 'Period forecast | Parking',
  preset: ['forecast'],
} as const

export function ParkingProjectionView(props: ParkingProjectionProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
