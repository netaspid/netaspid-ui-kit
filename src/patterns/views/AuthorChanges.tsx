import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Change preview / Publisher. Supply a profile with three objects and three stages. */
export type AuthorChangesProps = CompositionProps

const definition = {
  name: 'AuthorChanges',
  group: 'app-author',
  title: 'Change preview | Publisher',
  preset: ['audit'],
} as const

export function AuthorChangesView(props: AuthorChangesProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
