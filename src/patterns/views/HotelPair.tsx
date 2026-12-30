import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Record comparison / Hotels. Supply a profile with three objects and three stages. */
export type HotelPairProps = CompositionProps

const definition = {
  name: 'HotelPair',
  group: 'app-hotel',
  title: 'Record comparison | Hotels',
  preset: ['compare'],
} as const

export function HotelPairView(props: HotelPairProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
