import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Expert / Advertising agency. Supply a profile with three objects and three stages. */
export type PitchPersonPickerProps = CompositionProps & NavigationProps

const definition = {
  name: 'PitchPersonPicker',
  group: 'app-pitch',
  title: 'Expert | Advertising agency',
  preset: ['special5'],
} as const

export function PitchPersonPickerView(props: PitchPersonPickerProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
