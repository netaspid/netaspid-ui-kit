import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Baseline deviation / Translations. Supply a profile with three objects and three stages. */
export type LocaleValueFieldProps = CompositionProps

const definition = {
  name: 'LocaleValueField',
  group: 'app-locale',
  title: 'Baseline deviation | Translations',
  preset: ['unit'],
} as const

export function LocaleValueFieldView(props: LocaleValueFieldProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
