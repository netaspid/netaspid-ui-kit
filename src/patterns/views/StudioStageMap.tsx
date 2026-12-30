import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Transition matrix / Photo studios. Supply a profile with three objects and three stages. */
export type StudioStageMapProps = CompositionProps

const definition = {
  name: 'StudioStageMap',
  group: 'app-studio',
  title: 'Transition matrix | Photo studios',
  preset: ['matrix'],
} as const

export function StudioStageMapView(props: StudioStageMapProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
