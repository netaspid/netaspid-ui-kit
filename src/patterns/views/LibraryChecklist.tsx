import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Completeness check / Library. Supply a profile with three objects and three stages. */
export type LibraryChecklistProps = CompositionProps

const definition = {
  name: 'LibraryChecklist',
  group: 'app-library',
  title: 'Completeness check | Library',
  preset: ['quality'],
} as const

export function LibraryChecklistView(props: LibraryChecklistProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
