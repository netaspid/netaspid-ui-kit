import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Recurrence / Restaurant. Supply a profile with three objects and three stages. */
export type TableWeekdayPickerProps = CompositionProps & NavigationProps

const definition = {
  name: 'TableWeekdayPicker',
  group: 'app-table',
  title: 'Recurrence | Restaurant',
  preset: ['special2'],
} as const

export function TableWeekdayPickerView(props: TableWeekdayPickerProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
