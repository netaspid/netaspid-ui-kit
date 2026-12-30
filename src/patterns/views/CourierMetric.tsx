import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Period indicator / Courier delivery. Supply a profile with three objects and three stages. */
export type CourierMetricProps = CompositionProps

const definition = {
  name: 'CourierMetric',
  group: 'app-courier',
  title: 'Period indicator | Courier delivery',
  preset: ['metric'],
} as const

export function CourierMetricView(props: CourierMetricProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
