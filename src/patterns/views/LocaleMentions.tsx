import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Editing / Translations. Supply a profile with three objects and three stages. */
export type LocaleMentionsProps = CompositionProps & NavigationProps

const definition = {
  name: 'LocaleMentions',
  group: 'app-locale',
  title: 'Editing | Translations',
  preset: ['special2'],
} as const

export function LocaleMentionsView(props: LocaleMentionsProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
