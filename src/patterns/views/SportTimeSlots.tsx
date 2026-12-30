import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Slots / Sports clubs. Supply a profile with three objects and three stages. */
export type SportTimeSlotsProps = CompositionProps & NavigationProps

const definition = {
  name: 'SportTimeSlots',
  group: 'app-sport',
  title: 'Slots | Sports clubs',
  preset: ['special0'],
} as const

export function SportTimeSlotsView(props: SportTimeSlotsProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
