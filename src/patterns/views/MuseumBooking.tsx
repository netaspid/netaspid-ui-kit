import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Scheduled action / Museum funds. Supply a profile with three objects and three stages. */
export type MuseumBookingProps = CompositionProps

const definition = {
  name: 'MuseumBooking',
  group: 'app-museum',
  title: 'Scheduled action | Museum funds',
  preset: ['plan'],
} as const

export function MuseumBookingView(props: MuseumBookingProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
