import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Slots / Salons and services. Supply a profile with three objects and three stages. */
export type SalonTimeSlotsProps = CompositionProps & NavigationProps

const definition = {
  name: 'SalonTimeSlots',
  group: 'app-salon',
  title: 'Slots | Salons and services',
  preset: ['special0'],
} as const

export function SalonTimeSlotsView(props: SalonTimeSlotsProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
