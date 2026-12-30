import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Period indicator / Restaurant. Supply a profile with three objects and three stages. */
export type TableMetricProps = CompositionProps

const definition = {
  name: 'TableMetric',
  group: 'app-table',
  title: 'Period indicator | Restaurant',
  preset: ['metric'],
} as const

export function TableMetricView(props: TableMetricProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
