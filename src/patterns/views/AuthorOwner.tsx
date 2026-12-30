import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Assignee selection / Publisher. Supply a profile with three objects and three stages. */
export type AuthorOwnerProps = CompositionProps

const definition = {
  name: 'AuthorOwner',
  group: 'app-author',
  title: 'Assignee selection | Publisher',
  preset: ['assign'],
} as const

export function AuthorOwnerView(props: AuthorOwnerProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
