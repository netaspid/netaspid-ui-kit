import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Urgentness / Relocations. Supply a profile with three objects and three stages. */
export type MovePriorityPickerProps = CompositionProps & NavigationProps

const definition = {
  name: 'MovePriorityPicker',
  group: 'app-move',
  title: 'Urgentness | Relocations',
  preset: ['special3'],
} as const

export function MovePriorityPickerView(props: MovePriorityPickerProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
