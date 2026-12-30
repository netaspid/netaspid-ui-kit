import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Period indicator / Grants. Supply a profile with three objects and three stages. */
export type GrantMetricProps = CompositionProps

const definition = {
  name: 'GrantMetric',
  group: 'app-grant',
  title: 'Period indicator | Grants',
  preset: ['metric'],
} as const

export function GrantMetricView(props: GrantMetricProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
