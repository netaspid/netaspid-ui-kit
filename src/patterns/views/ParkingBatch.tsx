import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Batch operation / Parking. Supply a profile with three objects and three stages. */
export type ParkingBatchProps = CompositionProps

const definition = {
  name: 'ParkingBatch',
  group: 'app-parking',
  title: 'Batch operation | Parking',
  preset: ['bulk'],
} as const

export function ParkingBatchView(props: ParkingBatchProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
