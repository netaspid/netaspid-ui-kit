import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Item lookup / Publisher. Supply a profile with three objects and three stages. */
export type AuthorLookupProps = CompositionProps

const definition = {
  name: 'AuthorLookup',
  group: 'app-author',
  title: 'Item lookup | Publisher',
  preset: ['finder'],
} as const

export function AuthorLookupView(props: AuthorLookupProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
