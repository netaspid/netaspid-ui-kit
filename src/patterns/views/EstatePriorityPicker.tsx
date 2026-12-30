import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Priority / Real estate. Supply a profile with three objects and three stages. */
export type EstatePriorityPickerProps = CompositionProps & NavigationProps

const definition = {
  name: 'EstatePriorityPicker',
  group: 'app-estate',
  title: 'Priority | Real estate',
  preset: ['special3'],
} as const

export function EstatePriorityPickerView(props: EstatePriorityPickerProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
