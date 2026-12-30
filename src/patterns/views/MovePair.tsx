import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Record comparison / Relocations. Supply a profile with three objects and three stages. */
export type MovePairProps = CompositionProps

const definition = {
  name: 'MovePair',
  group: 'app-move',
  title: 'Record comparison | Relocations',
  preset: ['compare'],
} as const

export function MovePairView(props: MovePairProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
