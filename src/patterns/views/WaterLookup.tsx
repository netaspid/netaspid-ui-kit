import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Item lookup / Water supply. Supply a profile with three objects and three stages. */
export type WaterLookupProps = CompositionProps

const definition = {
  name: 'WaterLookup',
  group: 'app-water',
  title: 'Item lookup | Water supply',
  preset: ['finder'],
} as const

export function WaterLookupView(props: WaterLookupProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
