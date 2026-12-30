import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Period indicator / Sports clubs. Supply a profile with three objects and three stages. */
export type SportMetricProps = CompositionProps

const definition = {
  name: 'SportMetric',
  group: 'app-sport',
  title: 'Period indicator | Sports clubs',
  preset: ['metric'],
} as const

export function SportMetricView(props: SportMetricProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
