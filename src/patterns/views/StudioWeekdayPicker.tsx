import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Recurrence / Photo studios. Supply a profile with three objects and three stages. */
export type StudioWeekdayPickerProps = CompositionProps & NavigationProps

const definition = {
  name: 'StudioWeekdayPicker',
  group: 'app-studio',
  title: 'Recurrence | Photo studios',
  preset: ['special2'],
} as const

export function StudioWeekdayPickerView(props: StudioWeekdayPickerProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
