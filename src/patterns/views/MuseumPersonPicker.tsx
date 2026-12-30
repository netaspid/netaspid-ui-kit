import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Expert / Museum funds. Supply a profile with three objects and three stages. */
export type MuseumPersonPickerProps = CompositionProps & NavigationProps

const definition = {
  name: 'MuseumPersonPicker',
  group: 'app-museum',
  title: 'Expert | Museum funds',
  preset: ['special5'],
} as const

export function MuseumPersonPickerView(props: MuseumPersonPickerProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
