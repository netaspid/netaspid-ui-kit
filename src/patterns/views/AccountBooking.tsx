import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Scheduled action / Banking. Supply a profile with three objects and three stages. */
export type AccountBookingProps = CompositionProps

const definition = {
  name: 'AccountBooking',
  group: 'app-account',
  title: 'Scheduled action | Banking',
  preset: ['plan'],
} as const

export function AccountBookingView(props: AccountBookingProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
