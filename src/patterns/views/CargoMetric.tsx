import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Period indicator / Transportation. Supply a profile with three objects and three stages. */
export type CargoMetricProps = CompositionProps

const definition = {
  name: 'CargoMetric',
  group: 'app-cargo',
  title: 'Period indicator | Transportation',
  preset: ['metric'],
} as const

export function CargoMetricView(props: CargoMetricProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
