import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Period indicator / Solar power. Supply a profile with three objects and three stages. */
export type SolarMetricProps = CompositionProps

const definition = {
  name: 'SolarMetric',
  group: 'app-solar',
  title: 'Period indicator | Solar power',
  preset: ['metric'],
} as const

export function SolarMetricView(props: SolarMetricProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
