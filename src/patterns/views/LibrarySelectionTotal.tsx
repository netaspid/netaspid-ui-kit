import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Selection total / Library. Supply a profile with three objects and three stages. */
export type LibrarySelectionTotalProps = CompositionProps

const definition = {
  name: 'LibrarySelectionTotal',
  group: 'app-library',
  title: 'Selection total | Library',
  preset: ['sum'],
} as const

export function LibrarySelectionTotalView(props: LibrarySelectionTotalProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
