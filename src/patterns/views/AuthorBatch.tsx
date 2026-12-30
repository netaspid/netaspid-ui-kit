import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Batch operation / Publisher. Supply a profile with three objects and three stages. */
export type AuthorBatchProps = CompositionProps

const definition = {
  name: 'AuthorBatch',
  group: 'app-author',
  title: 'Batch operation | Publisher',
  preset: ['bulk'],
} as const

export function AuthorBatchView(props: AuthorBatchProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
