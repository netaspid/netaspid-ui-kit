import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Batch operation / Relocations. Supply a profile with three objects and three stages. */
export type MoveBatchProps = CompositionProps

const definition = {
  name: 'MoveBatch',
  group: 'app-move',
  title: 'Batch operation | Relocations',
  preset: ['bulk'],
} as const

export function MoveBatchView(props: MoveBatchProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
