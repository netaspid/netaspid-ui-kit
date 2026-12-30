import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Period indicator / Charity. Supply a profile with three objects and three stages. */
export type FundMetricProps = CompositionProps

const definition = {
  name: 'FundMetric',
  group: 'app-fund',
  title: 'Period indicator | Charity',
  preset: ['metric'],
} as const

export function FundMetricView(props: FundMetricProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
