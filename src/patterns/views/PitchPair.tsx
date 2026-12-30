import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Record comparison / Advertising agency. Supply a profile with three objects and three stages. */
export type PitchPairProps = CompositionProps

const definition = {
  name: 'PitchPair',
  group: 'app-pitch',
  title: 'Record comparison | Advertising agency',
  preset: ['compare'],
} as const

export function PitchPairView(props: PitchPairProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
