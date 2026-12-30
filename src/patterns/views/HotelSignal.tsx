import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Analytics dashboard / Hotels. Supply a profile with three objects and three stages. */
export type HotelSignalProps = CompositionProps

const definition = {
  name: 'HotelSignal',
  group: 'app-hotel',
  title: 'Analytics dashboard | Hotels',
  preset: ['trend'],
} as const

export function HotelSignalView(props: HotelSignalProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
