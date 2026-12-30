import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Item details / Publisher. Supply a profile with three objects and three stages. */
export type AuthorIdentityProps = CompositionProps

const definition = {
  name: 'AuthorIdentity',
  group: 'app-author',
  title: 'Item details | Publisher',
  preset: ['identity'],
} as const

export function AuthorIdentityView(props: AuthorIdentityProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
