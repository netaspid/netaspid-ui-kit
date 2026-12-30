import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Priority / Repair of machinery. Supply a profile with three objects and three stages. */
export type RepairPriorityPickerProps = CompositionProps & NavigationProps

const definition = {
  name: 'RepairPriorityPicker',
  group: 'app-repair',
  title: 'Priority | Repair of machinery',
  preset: ['special3'],
} as const

export function RepairPriorityPickerView(props: RepairPriorityPickerProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
