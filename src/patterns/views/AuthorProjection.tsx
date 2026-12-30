import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Period forecast / Publisher. Supply a profile with three objects and three stages. */
export type AuthorProjectionProps = CompositionProps

const definition = {
  name: 'AuthorProjection',
  group: 'app-author',
  title: 'Period forecast | Publisher',
  preset: ['forecast'],
} as const

export function AuthorProjectionView(props: AuthorProjectionProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
