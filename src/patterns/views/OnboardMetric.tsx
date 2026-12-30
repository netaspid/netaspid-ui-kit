import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Period indicator / Staff adaptation. Supply a profile with three objects and three stages. */
export type OnboardMetricProps = CompositionProps

const definition = {
  name: 'OnboardMetric',
  group: 'app-onboard',
  title: 'Period indicator | Staff adaptation',
  preset: ['metric'],
} as const

export function OnboardMetricView(props: OnboardMetricProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
