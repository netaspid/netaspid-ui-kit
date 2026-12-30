import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Metric breakdown / Translations. Supply a profile with three objects and three stages. */
export type LocaleShareProps = CompositionProps

const definition = {
  name: 'LocaleShare',
  group: 'app-locale',
  title: 'Metric breakdown | Translations',
  preset: ['split'],
} as const

export function LocaleShareView(props: LocaleShareProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
