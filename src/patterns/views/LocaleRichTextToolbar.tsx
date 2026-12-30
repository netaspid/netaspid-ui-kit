import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Note / Translations. Supply a profile with three objects and three stages. */
export type LocaleRichTextToolbarProps = CompositionProps & NavigationProps

const definition = {
  name: 'LocaleRichTextToolbar',
  group: 'app-locale',
  title: 'Note | Translations',
  preset: ['special4'],
} as const

export function LocaleRichTextToolbarView(props: LocaleRichTextToolbarProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
