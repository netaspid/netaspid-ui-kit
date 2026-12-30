import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Scheduled action / Publisher. Supply a profile with three objects and three stages. */
export type AuthorBookingProps = CompositionProps

const definition = {
  name: 'AuthorBooking',
  group: 'app-author',
  title: 'Scheduled action | Publisher',
  preset: ['plan'],
} as const

export function AuthorBookingView(props: AuthorBookingProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
