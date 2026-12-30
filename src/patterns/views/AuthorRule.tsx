import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Selection rule / Publisher. Supply a profile with three objects and three stages. */
export type AuthorRuleProps = CompositionProps

const definition = {
  name: 'AuthorRule',
  group: 'app-author',
  title: 'Selection rule | Publisher',
  preset: ['filter'],
} as const

export function AuthorRuleView(props: AuthorRuleProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
