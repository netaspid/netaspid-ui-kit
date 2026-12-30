import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Period indicator / Telecom. Supply a profile with three objects and three stages. */
export type TowerMetricProps = CompositionProps

const definition = {
  name: 'TowerMetric',
  group: 'app-tower',
  title: 'Period indicator | Telecom',
  preset: ['metric'],
} as const

export function TowerMetricView(props: TowerMetricProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
