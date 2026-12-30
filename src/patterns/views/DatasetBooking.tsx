import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Scheduled action / Data markup. Supply a profile with three objects and three stages. */
export type DatasetBookingProps = CompositionProps

const definition = {
  name: 'DatasetBooking',
  group: 'app-dataset',
  title: 'Scheduled action | Data markup',
  preset: ['plan'],
} as const

export function DatasetBookingView(props: DatasetBookingProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
