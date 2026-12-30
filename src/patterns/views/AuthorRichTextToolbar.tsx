import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Note / Publisher. Supply a profile with three objects and three stages. */
export type AuthorRichTextToolbarProps = CompositionProps & NavigationProps

const definition = {
  name: 'AuthorRichTextToolbar',
  group: 'app-author',
  title: 'Note | Publisher',
  preset: ['special4'],
} as const

export function AuthorRichTextToolbarView(props: AuthorRichTextToolbarProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
