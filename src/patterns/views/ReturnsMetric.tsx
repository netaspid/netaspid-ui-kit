import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Period indicator / Reverse logistics. Supply a profile with three objects and three stages. */
export type ReturnsMetricProps = CompositionProps

const definition = {
  name: 'ReturnsMetric',
  group: 'app-returns',
  title: 'Period indicator | Reverse logistics',
  preset: ['metric'],
} as const

export function ReturnsMetricView(props: ReturnsMetricProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
