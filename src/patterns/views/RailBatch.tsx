import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Batch operation / The railway. Supply a profile with three objects and three stages. */
export type RailBatchProps = CompositionProps

const definition = {
  name: 'RailBatch',
  group: 'app-rail',
  title: 'Batch operation | The railway',
  preset: ['bulk'],
} as const

export function RailBatchView(props: RailBatchProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
