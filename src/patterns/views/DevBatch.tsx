import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Batch operation / Development of software. Supply a profile with three objects and three stages. */
export type DevBatchProps = CompositionProps

const definition = {
  name: 'DevBatch',
  group: 'app-dev',
  title: 'Batch operation | Development of software',
  preset: ['bulk'],
} as const

export function DevBatchView(props: DevBatchProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
