import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Period indicator / Staff selection. Supply a profile with three objects and three stages. */
export type RecruitMetricProps = CompositionProps

const definition = {
  name: 'RecruitMetric',
  group: 'app-recruit',
  title: 'Period indicator | Staff selection',
  preset: ['metric'],
} as const

export function RecruitMetricView(props: RecruitMetricProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
