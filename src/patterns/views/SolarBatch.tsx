import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Batch operation / Solar power. Supply a profile with three objects and three stages. */
export type SolarBatchProps = CompositionProps

const definition = {
  name: 'SolarBatch',
  group: 'app-solar',
  title: 'Batch operation | Solar power',
  preset: ['bulk'],
} as const

export function SolarBatchView(props: SolarBatchProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
