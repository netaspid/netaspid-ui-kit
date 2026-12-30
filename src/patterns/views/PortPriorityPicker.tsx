import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Urgentness / Maritime logistics. Supply a profile with three objects and three stages. */
export type PortPriorityPickerProps = CompositionProps & NavigationProps

const definition = {
  name: 'PortPriorityPicker',
  group: 'app-port',
  title: 'Urgentness | Maritime logistics',
  preset: ['special3'],
} as const

export function PortPriorityPickerView(props: PortPriorityPickerProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
