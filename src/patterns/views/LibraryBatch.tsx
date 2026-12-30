import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Batch operation / Library. Supply a profile with three objects and three stages. */
export type LibraryBatchProps = CompositionProps

const definition = {
  name: 'LibraryBatch',
  group: 'app-library',
  title: 'Batch operation | Library',
  preset: ['bulk'],
} as const

export function LibraryBatchView(props: LibraryBatchProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
