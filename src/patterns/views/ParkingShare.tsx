import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Metric breakdown / Parking. Supply a profile with three objects and three stages. */
export type ParkingShareProps = CompositionProps

const definition = {
  name: 'ParkingShare',
  group: 'app-parking',
  title: 'Metric breakdown | Parking',
  preset: ['split'],
} as const

export function ParkingShareView(props: ParkingShareProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
