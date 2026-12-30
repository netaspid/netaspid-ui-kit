import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Batch operation / Media planning. Supply a profile with three objects and three stages. */
export type MediaBatchProps = CompositionProps

const definition = {
  name: 'MediaBatch',
  group: 'app-media',
  title: 'Batch operation | Media planning',
  preset: ['bulk'],
} as const

export function MediaBatchView(props: MediaBatchProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
