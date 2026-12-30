import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Recurrence / Sports clubs. Supply a profile with three objects and three stages. */
export type SportWeekdayPickerProps = CompositionProps & NavigationProps

const definition = {
  name: 'SportWeekdayPicker',
  group: 'app-sport',
  title: 'Recurrence | Sports clubs',
  preset: ['special2'],
} as const

export function SportWeekdayPickerView(props: SportWeekdayPickerProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
