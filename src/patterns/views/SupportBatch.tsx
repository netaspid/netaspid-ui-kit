import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Batch operation / Support. Supply a profile with three objects and three stages. */
export type SupportBatchProps = CompositionProps

const definition = {
  name: 'SupportBatch',
  group: 'app-support',
  title: 'Batch operation | Support',
  preset: ['bulk'],
} as const

export function SupportBatchView(props: SupportBatchProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
