import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Assignee selection / Library. Supply a profile with three objects and three stages. */
export type LibraryOwnerProps = CompositionProps

const definition = {
  name: 'LibraryOwner',
  group: 'app-library',
  title: 'Assignee selection | Library',
  preset: ['assign'],
} as const

export function LibraryOwnerView(props: LibraryOwnerProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
