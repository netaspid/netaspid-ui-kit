import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Expert / Insurance. Supply a profile with three objects and three stages. */
export type PolicyPersonPickerProps = CompositionProps & NavigationProps

const definition = {
  name: 'PolicyPersonPicker',
  group: 'app-policy',
  title: 'Expert | Insurance',
  preset: ['special5'],
} as const

export function PolicyPersonPickerView(props: PolicyPersonPickerProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
