import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Record comparison / Autoservice. Supply a profile with three objects and three stages. */
export type GaragePairProps = CompositionProps

const definition = {
  name: 'GaragePair',
  group: 'app-garage',
  title: 'Record comparison | Autoservice',
  preset: ['compare'],
} as const

export function GaragePairView(props: GaragePairProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
