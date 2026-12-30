import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Scheduled action / Streaming. Supply a profile with three objects and three stages. */
export type StreamBookingProps = CompositionProps

const definition = {
  name: 'StreamBooking',
  group: 'app-stream',
  title: 'Scheduled action | Streaming',
  preset: ['plan'],
} as const

export function StreamBookingView(props: StreamBookingProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
