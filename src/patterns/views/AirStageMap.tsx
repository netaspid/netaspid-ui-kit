import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Transition matrix / Air quality. Supply a profile with three objects and three stages. */
export type AirStageMapProps = CompositionProps

const definition = {
  name: 'AirStageMap',
  group: 'app-air',
  title: 'Transition matrix | Air quality',
  preset: ['matrix'],
} as const

export function AirStageMapView(props: AirStageMapProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
