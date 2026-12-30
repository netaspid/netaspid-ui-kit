import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Period forecast / Library. Supply a profile with three objects and three stages. */
export type LibraryProjectionProps = CompositionProps

const definition = {
  name: 'LibraryProjection',
  group: 'app-library',
  title: 'Period forecast | Library',
  preset: ['forecast'],
} as const

export function LibraryProjectionView(props: LibraryProjectionProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
