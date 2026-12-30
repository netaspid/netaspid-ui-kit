import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Status action / Library. Supply a profile with three objects and three stages. */
export type LibraryStatusActionProps = CompositionProps

const definition = {
  name: 'LibraryStatusAction',
  group: 'app-library',
  title: 'Status action | Library',
  preset: ['action'],
} as const

export function LibraryStatusActionView(props: LibraryStatusActionProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
