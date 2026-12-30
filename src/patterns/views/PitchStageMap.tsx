import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Transition matrix / Advertising agency. Supply a profile with three objects and three stages. */
export type PitchStageMapProps = CompositionProps

const definition = {
  name: 'PitchStageMap',
  group: 'app-pitch',
  title: 'Transition matrix | Advertising agency',
  preset: ['matrix'],
} as const

export function PitchStageMapView(props: PitchStageMapProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
