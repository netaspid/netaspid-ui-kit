import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Period indicator / Hotels. Supply a profile with three objects and three stages. */
export type HotelMetricProps = CompositionProps

const definition = {
  name: 'HotelMetric',
  group: 'app-hotel',
  title: 'Period indicator | Hotels',
  preset: ['metric'],
} as const

export function HotelMetricView(props: HotelMetricProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
