import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Transition matrix / Telecom. Supply a profile with three objects and three stages. */
export type TowerStageMapProps = CompositionProps

const definition = {
  name: 'TowerStageMap',
  group: 'app-tower',
  title: 'Transition matrix | Telecom',
  preset: ['matrix'],
} as const

export function TowerStageMapView(props: TowerStageMapProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
