import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Period indicator / Greenhouses. Supply a profile with three objects and three stages. */
export type AgroMetricProps = CompositionProps

const definition = {
  name: 'AgroMetric',
  group: 'app-agro',
  title: 'Period indicator | Greenhouses',
  preset: ['metric'],
} as const

export function AgroMetricView(props: AgroMetricProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
