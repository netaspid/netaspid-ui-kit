import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Period forecast / Hotels. Supply a profile with three objects and three stages. */
export type HotelProjectionProps = CompositionProps

const definition = {
  name: 'HotelProjection',
  group: 'app-hotel',
  title: 'Period forecast | Hotels',
  preset: ['forecast'],
} as const

export function HotelProjectionView(props: HotelProjectionProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
