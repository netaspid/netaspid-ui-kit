import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Threshold check / Parking. Supply a profile with three objects and three stages. */
export type ParkingThresholdProps = CompositionProps

const definition = {
  name: 'ParkingThreshold',
  group: 'app-parking',
  title: 'Threshold check | Parking',
  preset: ['limit'],
} as const

export function ParkingThresholdView(props: ParkingThresholdProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
