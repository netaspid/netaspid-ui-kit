import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Period indicator / Parking. Supply a profile with three objects and three stages. */
export type ParkingMetricProps = CompositionProps

const definition = {
  name: 'ParkingMetric',
  group: 'app-parking',
  title: 'Period indicator | Parking',
  preset: ['metric'],
} as const

export function ParkingMetricView(props: ParkingMetricProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
