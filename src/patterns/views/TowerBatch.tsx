import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Batch operation / Telecom. Supply a profile with three objects and three stages. */
export type TowerBatchProps = CompositionProps

const definition = {
  name: 'TowerBatch',
  group: 'app-tower',
  title: 'Batch operation | Telecom',
  preset: ['bulk'],
} as const

export function TowerBatchView(props: TowerBatchProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
