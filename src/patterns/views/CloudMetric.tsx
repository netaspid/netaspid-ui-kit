import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Period indicator / Cloud resources. Supply a profile with three objects and three stages. */
export type CloudMetricProps = CompositionProps

const definition = {
  name: 'CloudMetric',
  group: 'app-cloud',
  title: 'Period indicator | Cloud resources',
  preset: ['metric'],
} as const

export function CloudMetricView(props: CloudMetricProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
