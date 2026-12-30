import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Scheduled action / Support. Supply a profile with three objects and three stages. */
export type SupportBookingProps = CompositionProps

const definition = {
  name: 'SupportBooking',
  group: 'app-support',
  title: 'Scheduled action | Support',
  preset: ['plan'],
} as const

export function SupportBookingView(props: SupportBookingProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
