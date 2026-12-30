import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Threshold check / Hotels. Supply a profile with three objects and three stages. */
export type HotelThresholdProps = CompositionProps

const definition = {
  name: 'HotelThreshold',
  group: 'app-hotel',
  title: 'Threshold check | Hotels',
  preset: ['limit'],
} as const

export function HotelThresholdView(props: HotelThresholdProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
