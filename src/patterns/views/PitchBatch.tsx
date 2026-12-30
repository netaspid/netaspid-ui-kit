import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Batch operation / Advertising agency. Supply a profile with three objects and three stages. */
export type PitchBatchProps = CompositionProps

const definition = {
  name: 'PitchBatch',
  group: 'app-pitch',
  title: 'Batch operation | Advertising agency',
  preset: ['bulk'],
} as const

export function PitchBatchView(props: PitchBatchProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
