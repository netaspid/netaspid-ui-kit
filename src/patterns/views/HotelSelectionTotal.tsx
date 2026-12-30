import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Selection total / Hotels. Supply a profile with three objects and three stages. */
export type HotelSelectionTotalProps = CompositionProps

const definition = {
  name: 'HotelSelectionTotal',
  group: 'app-hotel',
  title: 'Selection total | Hotels',
  preset: ['sum'],
} as const

export function HotelSelectionTotalView(props: HotelSelectionTotalProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
