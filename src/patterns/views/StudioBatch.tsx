import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Batch operation / Photo studios. Supply a profile with three objects and three stages. */
export type StudioBatchProps = CompositionProps

const definition = {
  name: 'StudioBatch',
  group: 'app-studio',
  title: 'Batch operation | Photo studios',
  preset: ['bulk'],
} as const

export function StudioBatchView(props: StudioBatchProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
