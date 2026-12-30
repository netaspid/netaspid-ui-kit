import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Period indicator / Urban services. Supply a profile with three objects and three stages. */
export type MunicipalMetricProps = CompositionProps

const definition = {
  name: 'MunicipalMetric',
  group: 'app-municipal',
  title: 'Period indicator | Urban services',
  preset: ['metric'],
} as const

export function MunicipalMetricView(props: MunicipalMetricProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
