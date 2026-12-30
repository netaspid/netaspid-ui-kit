import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Batch operation / Assembling systems. Supply a profile with three objects and three stages. */
export type BuildBatchProps = CompositionProps

const definition = {
  name: 'BuildBatch',
  group: 'app-build',
  title: 'Batch operation | Assembling systems',
  preset: ['bulk'],
} as const

export function BuildBatchView(props: BuildBatchProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
