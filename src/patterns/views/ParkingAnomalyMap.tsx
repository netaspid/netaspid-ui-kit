import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Map of events / Parking. Supply a profile with three objects and three stages. */
export type ParkingAnomalyMapProps = CompositionProps & NavigationProps

const definition = {
  name: 'ParkingAnomalyMap',
  group: 'app-parking',
  title: 'Map of events | Parking',
  preset: ['special0'],
} as const

export function ParkingAnomalyMapView(props: ParkingAnomalyMapProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
