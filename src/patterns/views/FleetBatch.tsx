import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Batch operation / Fleet management. Supply a profile with three objects and three stages. */
export type FleetBatchProps = CompositionProps

const definition = {
  name: 'FleetBatch',
  group: 'app-fleet',
  title: 'Batch operation | Fleet management',
  preset: ['bulk'],
} as const

export function FleetBatchView(props: FleetBatchProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
