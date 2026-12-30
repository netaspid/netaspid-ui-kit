import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Structure / Library. Supply a profile with three objects and three stages. */
export type LibraryCapacitySegmentsProps = CompositionProps & NavigationProps

const definition = {
  name: 'LibraryCapacitySegments',
  group: 'app-library',
  title: 'Structure | Library',
  preset: ['special3'],
} as const

export function LibraryCapacitySegmentsView(props: LibraryCapacitySegmentsProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
