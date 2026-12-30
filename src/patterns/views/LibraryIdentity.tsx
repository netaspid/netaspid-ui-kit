import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Item details / Library. Supply a profile with three objects and three stages. */
export type LibraryIdentityProps = CompositionProps

const definition = {
  name: 'LibraryIdentity',
  group: 'app-library',
  title: 'Item details | Library',
  preset: ['identity'],
} as const

export function LibraryIdentityView(props: LibraryIdentityProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
