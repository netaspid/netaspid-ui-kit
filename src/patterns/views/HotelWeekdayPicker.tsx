import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Recurrence / Hotels. Supply a profile with three objects and three stages. */
export type HotelWeekdayPickerProps = CompositionProps & NavigationProps

const definition = {
  name: 'HotelWeekdayPicker',
  group: 'app-hotel',
  title: 'Recurrence | Hotels',
  preset: ['special2'],
} as const

export function HotelWeekdayPickerView(props: HotelWeekdayPickerProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
