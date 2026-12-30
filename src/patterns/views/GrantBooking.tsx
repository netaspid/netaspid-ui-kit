import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Scheduled action / Grants. Supply a profile with three objects and three stages. */
export type GrantBookingProps = CompositionProps

const definition = {
  name: 'GrantBooking',
  group: 'app-grant',
  title: 'Scheduled action | Grants',
  preset: ['plan'],
} as const

export function GrantBookingView(props: GrantBookingProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
