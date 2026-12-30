import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Editing / Publisher. Supply a profile with three objects and three stages. */
export type AuthorMentionsProps = CompositionProps & NavigationProps

const definition = {
  name: 'AuthorMentions',
  group: 'app-author',
  title: 'Editing | Publisher',
  preset: ['special2'],
} as const

export function AuthorMentionsView(props: AuthorMentionsProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
