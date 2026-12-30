import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Priority / Support. Supply a profile with three objects and three stages. */
export type SupportPriorityPickerProps = CompositionProps & NavigationProps

const definition = {
  name: 'SupportPriorityPicker',
  group: 'app-support',
  title: 'Priority | Support',
  preset: ['special3'],
} as const

export function SupportPriorityPickerView(props: SupportPriorityPickerProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
