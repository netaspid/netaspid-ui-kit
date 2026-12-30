import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Scheduled action / Cloud resources. Supply a profile with three objects and three stages. */
export type CloudBookingProps = CompositionProps

const definition = {
  name: 'CloudBooking',
  group: 'app-cloud',
  title: 'Scheduled action | Cloud resources',
  preset: ['plan'],
} as const

export function CloudBookingView(props: CloudBookingProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
