import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps } from '../contracts'
import { renderControl } from '../renderers'

/** Booking choices. Override the default label through props. */
export type BookingPageProps = ControlProps & LabelProps

const definition = {
  name: 'BookingPage',
  group: 'templates',
  title: 'Booking choices',
  preset: ['calendar', 'December 2026', []],
} as const

export function BookingPageView(props: BookingPageProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
