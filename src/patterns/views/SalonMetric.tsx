import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Period indicator / Salons and services. Supply a profile with three objects and three stages. */
export type SalonMetricProps = CompositionProps

const definition = {
  name: 'SalonMetric',
  group: 'app-salon',
  title: 'Period indicator | Salons and services',
  preset: ['metric'],
} as const

export function SalonMetricView(props: SalonMetricProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
