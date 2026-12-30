import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Batch operation / Tickets and events. Supply a profile with three objects and three stages. */
export type VenueBatchProps = CompositionProps

const definition = {
  name: 'VenueBatch',
  group: 'app-venue',
  title: 'Batch operation | Tickets and events',
  preset: ['bulk'],
} as const

export function VenueBatchView(props: VenueBatchProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
