import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Scheduled action / Telecom. Supply a profile with three objects and three stages. */
export type TowerBookingProps = CompositionProps

const definition = {
  name: 'TowerBooking',
  group: 'app-tower',
  title: 'Scheduled action | Telecom',
  preset: ['plan'],
} as const

export function TowerBookingView(props: TowerBookingProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
