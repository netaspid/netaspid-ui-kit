import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Scheduled action / Urban services. Supply a profile with three objects and three stages. */
export type MunicipalBookingProps = CompositionProps

const definition = {
  name: 'MunicipalBooking',
  group: 'app-municipal',
  title: 'Scheduled action | Urban services',
  preset: ['plan'],
} as const

export function MunicipalBookingView(props: MunicipalBookingProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
