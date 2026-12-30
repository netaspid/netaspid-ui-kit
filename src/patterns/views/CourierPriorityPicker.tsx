import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Urgentness / Courier delivery. Supply a profile with three objects and three stages. */
export type CourierPriorityPickerProps = CompositionProps & NavigationProps

const definition = {
  name: 'CourierPriorityPicker',
  group: 'app-courier',
  title: 'Urgentness | Courier delivery',
  preset: ['special3'],
} as const

export function CourierPriorityPickerView(props: CourierPriorityPickerProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
