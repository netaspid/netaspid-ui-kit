import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Transition matrix / Editorial. Supply a profile with three objects and three stages. */
export type ContentStageMapProps = CompositionProps

const definition = {
  name: 'ContentStageMap',
  group: 'app-content',
  title: 'Transition matrix | Editorial',
  preset: ['matrix'],
} as const

export function ContentStageMapView(props: ContentStageMapProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
