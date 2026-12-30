import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Status action / Publisher. Supply a profile with three objects and three stages. */
export type AuthorStatusActionProps = CompositionProps

const definition = {
  name: 'AuthorStatusAction',
  group: 'app-author',
  title: 'Status action | Publisher',
  preset: ['action'],
} as const

export function AuthorStatusActionView(props: AuthorStatusActionProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
