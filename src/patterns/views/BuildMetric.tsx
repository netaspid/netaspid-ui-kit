import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Period indicator / Assembling systems. Supply a profile with three objects and three stages. */
export type BuildMetricProps = CompositionProps

const definition = {
  name: 'BuildMetric',
  group: 'app-build',
  title: 'Period indicator | Assembling systems',
  preset: ['metric'],
} as const

export function BuildMetricView(props: BuildMetricProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
