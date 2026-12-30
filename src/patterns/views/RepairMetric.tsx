import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Period indicator / Repair of machinery. Supply a profile with three objects and three stages. */
export type RepairMetricProps = CompositionProps

const definition = {
  name: 'RepairMetric',
  group: 'app-repair',
  title: 'Period indicator | Repair of machinery',
  preset: ['metric'],
} as const

export function RepairMetricView(props: RepairMetricProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
