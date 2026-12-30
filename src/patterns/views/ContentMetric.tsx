import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Period indicator / Editorial. Supply a profile with three objects and three stages. */
export type ContentMetricProps = CompositionProps

const definition = {
  name: 'ContentMetric',
  group: 'app-content',
  title: 'Period indicator | Editorial',
  preset: ['metric'],
} as const

export function ContentMetricView(props: ContentMetricProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
