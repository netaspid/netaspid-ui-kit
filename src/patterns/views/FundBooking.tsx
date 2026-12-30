import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Scheduled action / Charity. Supply a profile with three objects and three stages. */
export type FundBookingProps = CompositionProps

const definition = {
  name: 'FundBooking',
  group: 'app-fund',
  title: 'Scheduled action | Charity',
  preset: ['plan'],
} as const

export function FundBookingView(props: FundBookingProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
