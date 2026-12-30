import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Selection total / Translations. Supply a profile with three objects and three stages. */
export type LocaleSelectionTotalProps = CompositionProps

const definition = {
  name: 'LocaleSelectionTotal',
  group: 'app-locale',
  title: 'Selection total | Translations',
  preset: ['sum'],
} as const

export function LocaleSelectionTotalView(props: LocaleSelectionTotalProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
