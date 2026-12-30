import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Completeness check / Translations. Supply a profile with three objects and three stages. */
export type LocaleChecklistProps = CompositionProps

const definition = {
  name: 'LocaleChecklist',
  group: 'app-locale',
  title: 'Completeness check | Translations',
  preset: ['quality'],
} as const

export function LocaleChecklistView(props: LocaleChecklistProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
