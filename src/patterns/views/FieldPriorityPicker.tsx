import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Urgentness / On-site service. Supply a profile with three objects and three stages. */
export type FieldPriorityPickerProps = CompositionProps & NavigationProps

const definition = {
  name: 'FieldPriorityPicker',
  group: 'app-field',
  title: 'Urgentness | On-site service',
  preset: ['special3'],
} as const

export function FieldPriorityPickerView(props: FieldPriorityPickerProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
