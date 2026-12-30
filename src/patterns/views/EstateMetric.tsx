import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Period indicator / Real estate. Supply a profile with three objects and three stages. */
export type EstateMetricProps = CompositionProps

const definition = {
  name: 'EstateMetric',
  group: 'app-estate',
  title: 'Period indicator | Real estate',
  preset: ['metric'],
} as const

export function EstateMetricView(props: EstateMetricProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
