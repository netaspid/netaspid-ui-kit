import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Scheduled action / Relocations. Supply a profile with three objects and three stages. */
export type MoveBookingProps = CompositionProps

const definition = {
  name: 'MoveBooking',
  group: 'app-move',
  title: 'Scheduled action | Relocations',
  preset: ['plan'],
} as const

export function MoveBookingView(props: MoveBookingProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
