import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Transition matrix / Media planning. Supply a profile with three objects and three stages. */
export type MediaStageMapProps = CompositionProps

const definition = {
  name: 'MediaStageMap',
  group: 'app-media',
  title: 'Transition matrix | Media planning',
  preset: ['matrix'],
} as const

export function MediaStageMapView(props: MediaStageMapProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
