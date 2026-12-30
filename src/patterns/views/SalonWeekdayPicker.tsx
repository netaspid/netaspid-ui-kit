import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Recurrence / Salons and services. Supply a profile with three objects and three stages. */
export type SalonWeekdayPickerProps = CompositionProps & NavigationProps

const definition = {
  name: 'SalonWeekdayPicker',
  group: 'app-salon',
  title: 'Recurrence | Salons and services',
  preset: ['special2'],
} as const

export function SalonWeekdayPickerView(props: SalonWeekdayPickerProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
