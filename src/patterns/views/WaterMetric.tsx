import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Period indicator / Water supply. Supply a profile with three objects and three stages. */
export type WaterMetricProps = CompositionProps

const definition = {
  name: 'WaterMetric',
  group: 'app-water',
  title: 'Period indicator | Water supply',
  preset: ['metric'],
} as const

export function WaterMetricView(props: WaterMetricProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
