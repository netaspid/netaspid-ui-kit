import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Period indicator / Banking. Supply a profile with three objects and three stages. */
export type AccountMetricProps = CompositionProps

const definition = {
  name: 'AccountMetric',
  group: 'app-account',
  title: 'Period indicator | Banking',
  preset: ['metric'],
} as const

export function AccountMetricView(props: AccountMetricProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
