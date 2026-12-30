import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Metric breakdown / Library. Supply a profile with three objects and three stages. */
export type LibraryShareProps = CompositionProps

const definition = {
  name: 'LibraryShare',
  group: 'app-library',
  title: 'Metric breakdown | Library',
  preset: ['split'],
} as const

export function LibraryShareView(props: LibraryShareProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
