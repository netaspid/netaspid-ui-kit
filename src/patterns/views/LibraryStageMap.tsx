import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Transition matrix / Library. Supply a profile with three objects and three stages. */
export type LibraryStageMapProps = CompositionProps

const definition = {
  name: 'LibraryStageMap',
  group: 'app-library',
  title: 'Transition matrix | Library',
  preset: ['matrix'],
} as const

export function LibraryStageMapView(props: LibraryStageMapProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
