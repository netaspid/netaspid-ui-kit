import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Item lookup / The railway. Supply a profile with three objects and three stages. */
export type RailLookupProps = CompositionProps

const definition = {
  name: 'RailLookup',
  group: 'app-rail',
  title: 'Item lookup | The railway',
  preset: ['finder'],
} as const

export function RailLookupView(props: RailLookupProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
