import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Recurrence / Enrollment in the clinic. Supply a profile with three objects and three stages. */
export type ClinicWeekdayPickerProps = CompositionProps & NavigationProps

const definition = {
  name: 'ClinicWeekdayPicker',
  group: 'app-clinic',
  title: 'Recurrence | Enrollment in the clinic',
  preset: ['special2'],
} as const

export function ClinicWeekdayPickerView(props: ClinicWeekdayPickerProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
