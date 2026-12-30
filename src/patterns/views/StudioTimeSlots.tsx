import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Slots / Photo studios. Supply a profile with three objects and three stages. */
export type StudioTimeSlotsProps = CompositionProps & NavigationProps

const definition = {
  name: 'StudioTimeSlots',
  group: 'app-studio',
  title: 'Slots | Photo studios',
  preset: ['special0'],
} as const

export function StudioTimeSlotsView(props: StudioTimeSlotsProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
