import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Batch operation / Editorial. Supply a profile with three objects and three stages. */
export type ContentBatchProps = CompositionProps

const definition = {
  name: 'ContentBatch',
  group: 'app-content',
  title: 'Batch operation | Editorial',
  preset: ['bulk'],
} as const

export function ContentBatchView(props: ContentBatchProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
