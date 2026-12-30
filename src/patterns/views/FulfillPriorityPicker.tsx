import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Urgentness / Warehouse and equipment. Supply a profile with three objects and three stages. */
export type FulfillPriorityPickerProps = CompositionProps & NavigationProps

const definition = {
  name: 'FulfillPriorityPicker',
  group: 'app-fulfill',
  title: 'Urgentness | Warehouse and equipment',
  preset: ['special3'],
} as const

export function FulfillPriorityPickerView(props: FulfillPriorityPickerProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
