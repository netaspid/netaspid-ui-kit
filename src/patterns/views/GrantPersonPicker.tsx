import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Expert / Grants. Supply a profile with three objects and three stages. */
export type GrantPersonPickerProps = CompositionProps & NavigationProps

const definition = {
  name: 'GrantPersonPicker',
  group: 'app-grant',
  title: 'Expert | Grants',
  preset: ['special5'],
} as const

export function GrantPersonPickerView(props: GrantPersonPickerProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
