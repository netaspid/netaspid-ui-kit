import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Scheduled action / Translations. Supply a profile with three objects and three stages. */
export type LocaleBookingProps = CompositionProps

const definition = {
  name: 'LocaleBooking',
  group: 'app-locale',
  title: 'Scheduled action | Translations',
  preset: ['plan'],
} as const

export function LocaleBookingView(props: LocaleBookingProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
