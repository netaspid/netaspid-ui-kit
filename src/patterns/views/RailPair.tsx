import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Record comparison / The railway. Supply a profile with three objects and three stages. */
export type RailPairProps = CompositionProps

const definition = {
  name: 'RailPair',
  group: 'app-rail',
  title: 'Record comparison | The railway',
  preset: ['compare'],
} as const

export function RailPairView(props: RailPairProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
