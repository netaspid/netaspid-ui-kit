import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Item lookup / Library. Supply a profile with three objects and three stages. */
export type LibraryLookupProps = CompositionProps

const definition = {
  name: 'LibraryLookup',
  group: 'app-library',
  title: 'Item lookup | Library',
  preset: ['finder'],
} as const

export function LibraryLookupView(props: LibraryLookupProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
