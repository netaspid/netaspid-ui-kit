import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Batch operation / Negotiating. Supply a profile with three objects and three stages. */
export type MeetBatchProps = CompositionProps

const definition = {
  name: 'MeetBatch',
  group: 'app-meet',
  title: 'Batch operation | Negotiating',
  preset: ['bulk'],
} as const

export function MeetBatchView(props: MeetBatchProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
