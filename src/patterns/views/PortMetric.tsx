import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Period indicator / Maritime logistics. Supply a profile with three objects and three stages. */
export type PortMetricProps = CompositionProps

const definition = {
  name: 'PortMetric',
  group: 'app-port',
  title: 'Period indicator | Maritime logistics',
  preset: ['metric'],
} as const

export function PortMetricView(props: PortMetricProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
