import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Priority / Editorial. Supply a profile with three objects and three stages. */
export type ContentPriorityPickerProps = CompositionProps & NavigationProps

const definition = {
  name: 'ContentPriorityPicker',
  group: 'app-content',
  title: 'Priority | Editorial',
  preset: ['special3'],
} as const

export function ContentPriorityPickerView(props: ContentPriorityPickerProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
