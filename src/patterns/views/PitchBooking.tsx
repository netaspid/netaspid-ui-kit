import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Scheduled action / Advertising agency. Supply a profile with three objects and three stages. */
export type PitchBookingProps = CompositionProps

const definition = {
  name: 'PitchBooking',
  group: 'app-pitch',
  title: 'Scheduled action | Advertising agency',
  preset: ['plan'],
} as const

export function PitchBookingView(props: PitchBookingProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
