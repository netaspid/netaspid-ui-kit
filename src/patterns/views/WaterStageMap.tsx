import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Transition matrix / Water supply. Supply a profile with three objects and three stages. */
export type WaterStageMapProps = CompositionProps

const definition = {
  name: 'WaterStageMap',
  group: 'app-water',
  title: 'Transition matrix | Water supply',
  preset: ['matrix'],
} as const

export function WaterStageMapView(props: WaterStageMapProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
