import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Analytics dashboard / Parking. Supply a profile with three objects and three stages. */
export type ParkingSignalProps = CompositionProps

const definition = {
  name: 'ParkingSignal',
  group: 'app-parking',
  title: 'Analytics dashboard | Parking',
  preset: ['trend'],
} as const

export function ParkingSignalView(props: ParkingSignalProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
