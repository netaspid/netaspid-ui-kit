import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Period indicator / Subscriptions and licences. Supply a profile with three objects and three stages. */
export type LicenseMetricProps = CompositionProps

const definition = {
  name: 'LicenseMetric',
  group: 'app-license',
  title: 'Period indicator | Subscriptions and licences',
  preset: ['metric'],
} as const

export function LicenseMetricView(props: LicenseMetricProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
