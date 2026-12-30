import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Scheduled action / Solar power. Supply a profile with three objects and three stages. */
export type SolarBookingProps = CompositionProps

const definition = {
  name: 'SolarBooking',
  group: 'app-solar',
  title: 'Scheduled action | Solar power',
  preset: ['plan'],
} as const

export function SolarBookingView(props: SolarBookingProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
