import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Batch operation / Sports clubs. Supply a profile with three objects and three stages. */
export type SportBatchProps = CompositionProps

const definition = {
  name: 'SportBatch',
  group: 'app-sport',
  title: 'Batch operation | Sports clubs',
  preset: ['bulk'],
} as const

export function SportBatchView(props: SportBatchProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
