import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Priority / Printing. Supply a profile with three objects and three stages. */
export type PrintPriorityPickerProps = CompositionProps & NavigationProps

const definition = {
  name: 'PrintPriorityPicker',
  group: 'app-print',
  title: 'Priority | Printing',
  preset: ['special3'],
} as const

export function PrintPriorityPickerView(props: PrintPriorityPickerProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
