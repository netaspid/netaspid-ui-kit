import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Urgentness / The railway. Supply a profile with three objects and three stages. */
export type RailPriorityPickerProps = CompositionProps & NavigationProps

const definition = {
  name: 'RailPriorityPicker',
  group: 'app-rail',
  title: 'Urgentness | The railway',
  preset: ['special3'],
} as const

export function RailPriorityPickerView(props: RailPriorityPickerProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
