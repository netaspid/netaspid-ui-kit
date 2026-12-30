import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Period indicator / Advertising agency. Supply a profile with three objects and three stages. */
export type PitchMetricProps = CompositionProps

const definition = {
  name: 'PitchMetric',
  group: 'app-pitch',
  title: 'Period indicator | Advertising agency',
  preset: ['metric'],
} as const

export function PitchMetricView(props: PitchMetricProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
