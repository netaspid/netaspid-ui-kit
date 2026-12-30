import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Period indicator / Enrollment in the clinic. Supply a profile with three objects and three stages. */
export type ClinicMetricProps = CompositionProps

const definition = {
  name: 'ClinicMetric',
  group: 'app-clinic',
  title: 'Period indicator | Enrollment in the clinic',
  preset: ['metric'],
} as const

export function ClinicMetricView(props: ClinicMetricProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
