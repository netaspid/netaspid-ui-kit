import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Period indicator / Support. Supply a profile with three objects and three stages. */
export type SupportMetricProps = CompositionProps

const definition = {
  name: 'SupportMetric',
  group: 'app-support',
  title: 'Period indicator | Support',
  preset: ['metric'],
} as const

export function SupportMetricView(props: SupportMetricProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
