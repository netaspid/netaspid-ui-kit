import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Batch operation / Transportation. Supply a profile with three objects and three stages. */
export type CargoBatchProps = CompositionProps

const definition = {
  name: 'CargoBatch',
  group: 'app-cargo',
  title: 'Batch operation | Transportation',
  preset: ['bulk'],
} as const

export function CargoBatchView(props: CargoBatchProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
