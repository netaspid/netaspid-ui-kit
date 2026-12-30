import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Batch operation / Water supply. Supply a profile with three objects and three stages. */
export type WaterBatchProps = CompositionProps

const definition = {
  name: 'WaterBatch',
  group: 'app-water',
  title: 'Batch operation | Water supply',
  preset: ['bulk'],
} as const

export function WaterBatchView(props: WaterBatchProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
