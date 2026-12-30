import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Scheduled action / Greenhouses. Supply a profile with three objects and three stages. */
export type AgroBookingProps = CompositionProps

const definition = {
  name: 'AgroBooking',
  group: 'app-agro',
  title: 'Scheduled action | Greenhouses',
  preset: ['plan'],
} as const

export function AgroBookingView(props: AgroBookingProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
