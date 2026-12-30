import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Scheduled action / Contracts. Supply a profile with three objects and three stages. */
export type ContractBookingProps = CompositionProps

const definition = {
  name: 'ContractBooking',
  group: 'app-contract',
  title: 'Scheduled action | Contracts',
  preset: ['plan'],
} as const

export function ContractBookingView(props: ContractBookingProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
