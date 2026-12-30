import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Change preview / Translations. Supply a profile with three objects and three stages. */
export type LocaleChangesProps = CompositionProps

const definition = {
  name: 'LocaleChanges',
  group: 'app-locale',
  title: 'Change preview | Translations',
  preset: ['audit'],
} as const

export function LocaleChangesView(props: LocaleChangesProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
