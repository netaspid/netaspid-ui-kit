import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Batch operation / Courier delivery. Supply a profile with three objects and three stages. */
export type CourierBatchProps = CompositionProps

const definition = {
  name: 'CourierBatch',
  group: 'app-courier',
  title: 'Batch operation | Courier delivery',
  preset: ['bulk'],
} as const

export function CourierBatchView(props: CourierBatchProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
