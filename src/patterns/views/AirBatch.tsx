import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Batch operation / Air quality. Supply a profile with three objects and three stages. */
export type AirBatchProps = CompositionProps

const definition = {
  name: 'AirBatch',
  group: 'app-air',
  title: 'Batch operation | Air quality',
  preset: ['bulk'],
} as const

export function AirBatchView(props: AirBatchProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
