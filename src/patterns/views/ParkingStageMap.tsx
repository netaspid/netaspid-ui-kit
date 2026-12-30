import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Transition matrix / Parking. Supply a profile with three objects and three stages. */
export type ParkingStageMapProps = CompositionProps

const definition = {
  name: 'ParkingStageMap',
  group: 'app-parking',
  title: 'Transition matrix | Parking',
  preset: ['matrix'],
} as const

export function ParkingStageMapView(props: ParkingStageMapProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
