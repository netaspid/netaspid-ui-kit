import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Priority / Development of software. Supply a profile with three objects and three stages. */
export type DevPriorityPickerProps = CompositionProps & NavigationProps

const definition = {
  name: 'DevPriorityPicker',
  group: 'app-dev',
  title: 'Priority | Development of software',
  preset: ['special3'],
} as const

export function DevPriorityPickerView(props: DevPriorityPickerProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
