import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Item lookup / Hotels. Supply a profile with three objects and three stages. */
export type HotelLookupProps = CompositionProps

const definition = {
  name: 'HotelLookup',
  group: 'app-hotel',
  title: 'Item lookup | Hotels',
  preset: ['finder'],
} as const

export function HotelLookupView(props: HotelLookupProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
