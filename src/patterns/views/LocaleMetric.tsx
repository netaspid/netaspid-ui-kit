import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Period indicator / Translations. Supply a profile with three objects and three stages. */
export type LocaleMetricProps = CompositionProps

const definition = {
  name: 'LocaleMetric',
  group: 'app-locale',
  title: 'Period indicator | Translations',
  preset: ['metric'],
} as const

export function LocaleMetricView(props: LocaleMetricProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
