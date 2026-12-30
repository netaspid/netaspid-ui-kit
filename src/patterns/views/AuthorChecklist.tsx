import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Completeness check / Publisher. Supply a profile with three objects and three stages. */
export type AuthorChecklistProps = CompositionProps

const definition = {
  name: 'AuthorChecklist',
  group: 'app-author',
  title: 'Completeness check | Publisher',
  preset: ['quality'],
} as const

export function AuthorChecklistView(props: AuthorChecklistProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
