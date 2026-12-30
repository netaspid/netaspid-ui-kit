import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Batch operation / Autoservice. Supply a profile with three objects and three stages. */
export type GarageBatchProps = CompositionProps

const definition = {
  name: 'GarageBatch',
  group: 'app-garage',
  title: 'Batch operation | Autoservice',
  preset: ['bulk'],
} as const

export function GarageBatchView(props: GarageBatchProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
