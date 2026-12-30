import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Item lookup / Advertising agency. Supply a profile with three objects and three stages. */
export type PitchLookupProps = CompositionProps

const definition = {
  name: 'PitchLookup',
  group: 'app-pitch',
  title: 'Item lookup | Advertising agency',
  preset: ['finder'],
} as const

export function PitchLookupView(props: PitchLookupProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
