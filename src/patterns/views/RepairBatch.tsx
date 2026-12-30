import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Batch operation / Repair of machinery. Supply a profile with three objects and three stages. */
export type RepairBatchProps = CompositionProps

const definition = {
  name: 'RepairBatch',
  group: 'app-repair',
  title: 'Batch operation | Repair of machinery',
  preset: ['bulk'],
} as const

export function RepairBatchView(props: RepairBatchProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
