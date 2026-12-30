import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Batch operation / Salons and services. Supply a profile with three objects and three stages. */
export type SalonBatchProps = CompositionProps

const definition = {
  name: 'SalonBatch',
  group: 'app-salon',
  title: 'Batch operation | Salons and services',
  preset: ['bulk'],
} as const

export function SalonBatchView(props: SalonBatchProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
