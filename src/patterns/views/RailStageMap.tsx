import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Transition matrix / The railway. Supply a profile with three objects and three stages. */
export type RailStageMapProps = CompositionProps

const definition = {
  name: 'RailStageMap',
  group: 'app-rail',
  title: 'Transition matrix | The railway',
  preset: ['matrix'],
} as const

export function RailStageMapView(props: RailStageMapProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
