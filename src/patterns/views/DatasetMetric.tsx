import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Period indicator / Data markup. Supply a profile with three objects and three stages. */
export type DatasetMetricProps = CompositionProps

const definition = {
  name: 'DatasetMetric',
  group: 'app-dataset',
  title: 'Period indicator | Data markup',
  preset: ['metric'],
} as const

export function DatasetMetricView(props: DatasetMetricProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
