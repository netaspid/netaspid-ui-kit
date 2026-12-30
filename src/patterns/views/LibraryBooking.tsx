import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Scheduled action / Library. Supply a profile with three objects and three stages. */
export type LibraryBookingProps = CompositionProps

const definition = {
  name: 'LibraryBooking',
  group: 'app-library',
  title: 'Scheduled action | Library',
  preset: ['plan'],
} as const

export function LibraryBookingView(props: LibraryBookingProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
