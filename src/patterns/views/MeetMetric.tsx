import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Period indicator / Negotiating. Supply a profile with three objects and three stages. */
export type MeetMetricProps = CompositionProps

const definition = {
  name: 'MeetMetric',
  group: 'app-meet',
  title: 'Period indicator | Negotiating',
  preset: ['metric'],
} as const

export function MeetMetricView(props: MeetMetricProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
