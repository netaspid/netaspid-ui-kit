import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Expert / Translations. Supply a profile with three objects and three stages. */
export type LocalePersonPickerProps = CompositionProps & NavigationProps

const definition = {
  name: 'LocalePersonPicker',
  group: 'app-locale',
  title: 'Expert | Translations',
  preset: ['special5'],
} as const

export function LocalePersonPickerView(props: LocalePersonPickerProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
