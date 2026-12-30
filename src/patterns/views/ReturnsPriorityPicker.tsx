import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Urgentness / Reverse logistics. Supply a profile with three objects and three stages. */
export type ReturnsPriorityPickerProps = CompositionProps & NavigationProps

const definition = {
  name: 'ReturnsPriorityPicker',
  group: 'app-returns',
  title: 'Urgentness | Reverse logistics',
  preset: ['special3'],
} as const

export function ReturnsPriorityPickerView(props: ReturnsPriorityPickerProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
