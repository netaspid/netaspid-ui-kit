import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Period indicator / Publisher. Supply a profile with three objects and three stages. */
export type AuthorMetricProps = CompositionProps

const definition = {
  name: 'AuthorMetric',
  group: 'app-author',
  title: 'Period indicator | Publisher',
  preset: ['metric'],
} as const

export function AuthorMetricView(props: AuthorMetricProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
