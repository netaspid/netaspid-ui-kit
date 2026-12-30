import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Batch operation / Designing. Supply a profile with three objects and three stages. */
export type DesignBatchProps = CompositionProps

const definition = {
  name: 'DesignBatch',
  group: 'app-design',
  title: 'Batch operation | Designing',
  preset: ['bulk'],
} as const

export function DesignBatchView(props: DesignBatchProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
