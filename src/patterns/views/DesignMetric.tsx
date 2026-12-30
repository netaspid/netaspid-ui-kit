import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Period indicator / Designing. Supply a profile with three objects and three stages. */
export type DesignMetricProps = CompositionProps

const definition = {
  name: 'DesignMetric',
  group: 'app-design',
  title: 'Period indicator | Designing',
  preset: ['metric'],
} as const

export function DesignMetricView(props: DesignMetricProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
