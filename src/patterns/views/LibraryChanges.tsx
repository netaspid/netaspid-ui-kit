import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Change preview / Library. Supply a profile with three objects and three stages. */
export type LibraryChangesProps = CompositionProps

const definition = {
  name: 'LibraryChanges',
  group: 'app-library',
  title: 'Change preview | Library',
  preset: ['audit'],
} as const

export function LibraryChangesView(props: LibraryChangesProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
