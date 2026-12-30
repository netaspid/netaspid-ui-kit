import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Analytics dashboard / Library. Supply a profile with three objects and three stages. */
export type LibrarySignalProps = CompositionProps

const definition = {
  name: 'LibrarySignal',
  group: 'app-library',
  title: 'Analytics dashboard | Library',
  preset: ['trend'],
} as const

export function LibrarySignalView(props: LibrarySignalProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
