import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Batch operation / Production. Supply a profile with three objects and three stages. */
export type WorkshopBatchProps = CompositionProps

const definition = {
  name: 'WorkshopBatch',
  group: 'app-workshop',
  title: 'Batch operation | Production',
  preset: ['bulk'],
} as const

export function WorkshopBatchView(props: WorkshopBatchProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
