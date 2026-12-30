import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Expert / Advance reports. Supply a profile with three objects and three stages. */
export type ExpensePersonPickerProps = CompositionProps & NavigationProps

const definition = {
  name: 'ExpensePersonPicker',
  group: 'app-expense',
  title: 'Expert | Advance reports',
  preset: ['special5'],
} as const

export function ExpensePersonPickerView(props: ExpensePersonPickerProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
