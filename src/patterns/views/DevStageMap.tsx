import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Transition matrix / Development of software. Supply a profile with three objects and three stages. */
export type DevStageMapProps = CompositionProps

const definition = {
  name: 'DevStageMap',
  group: 'app-dev',
  title: 'Transition matrix | Development of software',
  preset: ['matrix'],
} as const

export function DevStageMapView(props: DevStageMapProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
