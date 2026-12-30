import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Selection total / Parking. Supply a profile with three objects and three stages. */
export type ParkingSelectionTotalProps = CompositionProps

const definition = {
  name: 'ParkingSelectionTotal',
  group: 'app-parking',
  title: 'Selection total | Parking',
  preset: ['sum'],
} as const

export function ParkingSelectionTotalView(props: ParkingSelectionTotalProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
