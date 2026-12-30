import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Threshold check / Telecom. Supply a profile with three objects and three stages. */
export type TowerThresholdProps = CompositionProps

const definition = {
  name: 'TowerThreshold',
  group: 'app-tower',
  title: 'Threshold check | Telecom',
  preset: ['limit'],
} as const

export function TowerThresholdView(props: TowerThresholdProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
