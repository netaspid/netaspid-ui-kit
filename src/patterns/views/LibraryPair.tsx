import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Record comparison / Library. Supply a profile with three objects and three stages. */
export type LibraryPairProps = CompositionProps

const definition = {
  name: 'LibraryPair',
  group: 'app-library',
  title: 'Record comparison | Library',
  preset: ['compare'],
} as const

export function LibraryPairView(props: LibraryPairProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
