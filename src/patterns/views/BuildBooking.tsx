import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Scheduled action / Assembling systems. Supply a profile with three objects and three stages. */
export type BuildBookingProps = CompositionProps

const definition = {
  name: 'BuildBooking',
  group: 'app-build',
  title: 'Scheduled action | Assembling systems',
  preset: ['plan'],
} as const

export function BuildBookingView(props: BuildBookingProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
