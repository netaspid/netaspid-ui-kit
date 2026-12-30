import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Slots / Hotels. Supply a profile with three objects and three stages. */
export type HotelTimeSlotsProps = CompositionProps & NavigationProps

const definition = {
  name: 'HotelTimeSlots',
  group: 'app-hotel',
  title: 'Slots | Hotels',
  preset: ['special0'],
} as const

export function HotelTimeSlotsView(props: HotelTimeSlotsProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
