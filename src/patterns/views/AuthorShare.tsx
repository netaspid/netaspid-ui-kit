import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Metric breakdown / Publisher. Supply a profile with three objects and three stages. */
export type AuthorShareProps = CompositionProps

const definition = {
  name: 'AuthorShare',
  group: 'app-author',
  title: 'Metric breakdown | Publisher',
  preset: ['split'],
} as const

export function AuthorShareView(props: AuthorShareProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
