import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Scheduled action / Subscriptions and licences. Supply a profile with three objects and three stages. */
export type LicenseBookingProps = CompositionProps

const definition = {
  name: 'LicenseBooking',
  group: 'app-license',
  title: 'Scheduled action | Subscriptions and licences',
  preset: ['plan'],
} as const

export function LicenseBookingView(props: LicenseBookingProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
