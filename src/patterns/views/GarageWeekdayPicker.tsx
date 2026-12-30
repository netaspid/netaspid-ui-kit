import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Recurrence / Autoservice. Supply a profile with three objects and three stages. */
export type GarageWeekdayPickerProps = CompositionProps & NavigationProps

const definition = {
  name: 'GarageWeekdayPicker',
  group: 'app-garage',
  title: 'Recurrence | Autoservice',
  preset: ['special2'],
} as const

export function GarageWeekdayPickerView(props: GarageWeekdayPickerProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
