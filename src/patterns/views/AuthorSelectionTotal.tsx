import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Selection total / Publisher. Supply a profile with three objects and three stages. */
export type AuthorSelectionTotalProps = CompositionProps

const definition = {
  name: 'AuthorSelectionTotal',
  group: 'app-author',
  title: 'Selection total | Publisher',
  preset: ['sum'],
} as const

export function AuthorSelectionTotalView(props: AuthorSelectionTotalProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
