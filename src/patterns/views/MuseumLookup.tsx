import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Item lookup / Museum funds. Supply a profile with three objects and three stages. */
export type MuseumLookupProps = CompositionProps

const definition = {
  name: 'MuseumLookup',
  group: 'app-museum',
  title: 'Item lookup | Museum funds',
  preset: ['finder'],
} as const

export function MuseumLookupView(props: MuseumLookupProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
