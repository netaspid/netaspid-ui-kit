import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Record comparison / Museum funds. Supply a profile with three objects and three stages. */
export type MuseumPairProps = CompositionProps

const definition = {
  name: 'MuseumPair',
  group: 'app-museum',
  title: 'Record comparison | Museum funds',
  preset: ['compare'],
} as const

export function MuseumPairView(props: MuseumPairProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
