import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Period indicator / Media planning. Supply a profile with three objects and three stages. */
export type MediaMetricProps = CompositionProps

const definition = {
  name: 'MediaMetric',
  group: 'app-media',
  title: 'Period indicator | Media planning',
  preset: ['metric'],
} as const

export function MediaMetricView(props: MediaMetricProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
