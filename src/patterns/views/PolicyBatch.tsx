import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Batch operation / Insurance. Supply a profile with three objects and three stages. */
export type PolicyBatchProps = CompositionProps

const definition = {
  name: 'PolicyBatch',
  group: 'app-policy',
  title: 'Batch operation | Insurance',
  preset: ['bulk'],
} as const

export function PolicyBatchView(props: PolicyBatchProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
