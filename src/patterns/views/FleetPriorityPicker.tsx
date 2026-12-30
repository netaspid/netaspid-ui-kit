import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Urgentness / Fleet management. Supply a profile with three objects and three stages. */
export type FleetPriorityPickerProps = CompositionProps & NavigationProps

const definition = {
  name: 'FleetPriorityPicker',
  group: 'app-fleet',
  title: 'Urgentness | Fleet management',
  preset: ['special3'],
} as const

export function FleetPriorityPickerView(props: FleetPriorityPickerProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
