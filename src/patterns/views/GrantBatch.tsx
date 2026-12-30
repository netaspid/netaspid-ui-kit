import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Batch operation / Grants. Supply a profile with three objects and three stages. */
export type GrantBatchProps = CompositionProps

const definition = {
  name: 'GrantBatch',
  group: 'app-grant',
  title: 'Batch operation | Grants',
  preset: ['bulk'],
} as const

export function GrantBatchView(props: GrantBatchProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
