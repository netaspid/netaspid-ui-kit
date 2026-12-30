import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Period indicator / Insurance. Supply a profile with three objects and three stages. */
export type PolicyMetricProps = CompositionProps

const definition = {
  name: 'PolicyMetric',
  group: 'app-policy',
  title: 'Period indicator | Insurance',
  preset: ['metric'],
} as const

export function PolicyMetricView(props: PolicyMetricProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
