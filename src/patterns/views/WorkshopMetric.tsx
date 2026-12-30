import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Period indicator / Production. Supply a profile with three objects and three stages. */
export type WorkshopMetricProps = CompositionProps

const definition = {
  name: 'WorkshopMetric',
  group: 'app-workshop',
  title: 'Period indicator | Production',
  preset: ['metric'],
} as const

export function WorkshopMetricView(props: WorkshopMetricProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
