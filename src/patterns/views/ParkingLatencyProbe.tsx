import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Measurement / Parking. Supply a profile with three objects and three stages. */
export type ParkingLatencyProbeProps = CompositionProps & NavigationProps

const definition = {
  name: 'ParkingLatencyProbe',
  group: 'app-parking',
  title: 'Measurement | Parking',
  preset: ['special2'],
} as const

export function ParkingLatencyProbeView(props: ParkingLatencyProbeProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
