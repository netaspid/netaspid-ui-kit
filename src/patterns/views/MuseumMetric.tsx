import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Period indicator / Museum funds. Supply a profile with three objects and three stages. */
export type MuseumMetricProps = CompositionProps

const definition = {
  name: 'MuseumMetric',
  group: 'app-museum',
  title: 'Period indicator | Museum funds',
  preset: ['metric'],
} as const

export function MuseumMetricView(props: MuseumMetricProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
