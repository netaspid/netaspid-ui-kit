import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Transition matrix / Hotels. Supply a profile with three objects and three stages. */
export type HotelStageMapProps = CompositionProps

const definition = {
  name: 'HotelStageMap',
  group: 'app-hotel',
  title: 'Transition matrix | Hotels',
  preset: ['matrix'],
} as const

export function HotelStageMapView(props: HotelStageMapProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
