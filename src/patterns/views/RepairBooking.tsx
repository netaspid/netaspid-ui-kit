import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Scheduled action / Repair of machinery. Supply a profile with three objects and three stages. */
export type RepairBookingProps = CompositionProps

const definition = {
  name: 'RepairBooking',
  group: 'app-repair',
  title: 'Scheduled action | Repair of machinery',
  preset: ['plan'],
} as const

export function RepairBookingView(props: RepairBookingProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
