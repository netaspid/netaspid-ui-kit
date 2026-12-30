import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Signal threshold / Parking. Supply a profile with three objects and three stages. */
export type ParkingThresholdsProps = CompositionProps & NavigationProps

const definition = {
  name: 'ParkingThresholds',
  group: 'app-parking',
  title: 'Signal threshold | Parking',
  preset: ['special1'],
} as const

export function ParkingThresholdsView(props: ParkingThresholdsProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
