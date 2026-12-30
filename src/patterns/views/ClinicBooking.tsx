import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Scheduled action / Enrollment in the clinic. Supply a profile with three objects and three stages. */
export type ClinicBookingProps = CompositionProps

const definition = {
  name: 'ClinicBooking',
  group: 'app-clinic',
  title: 'Scheduled action | Enrollment in the clinic',
  preset: ['plan'],
} as const

export function ClinicBookingView(props: ClinicBookingProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
