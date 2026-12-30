import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Threshold check / Water supply. Supply a profile with three objects and three stages. */
export type WaterThresholdProps = CompositionProps

const definition = {
  name: 'WaterThreshold',
  group: 'app-water',
  title: 'Threshold check | Water supply',
  preset: ['limit'],
} as const

export function WaterThresholdView(props: WaterThresholdProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
