import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Urgentness / Transportation. Supply a profile with three objects and three stages. */
export type CargoPriorityPickerProps = CompositionProps & NavigationProps

const definition = {
  name: 'CargoPriorityPicker',
  group: 'app-cargo',
  title: 'Urgentness | Transportation',
  preset: ['special3'],
} as const

export function CargoPriorityPickerView(props: CargoPriorityPickerProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
