import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Period indicator / Autoservice. Supply a profile with three objects and three stages. */
export type GarageMetricProps = CompositionProps

const definition = {
  name: 'GarageMetric',
  group: 'app-garage',
  title: 'Period indicator | Autoservice',
  preset: ['metric'],
} as const

export function GarageMetricView(props: GarageMetricProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
