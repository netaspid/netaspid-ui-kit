import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Transition matrix / Solar power. Supply a profile with three objects and three stages. */
export type SolarStageMapProps = CompositionProps

const definition = {
  name: 'SolarStageMap',
  group: 'app-solar',
  title: 'Transition matrix | Solar power',
  preset: ['matrix'],
} as const

export function SolarStageMapView(props: SolarStageMapProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
