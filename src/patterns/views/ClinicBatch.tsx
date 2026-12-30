import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Batch operation / Enrollment in the clinic. Supply a profile with three objects and three stages. */
export type ClinicBatchProps = CompositionProps

const definition = {
  name: 'ClinicBatch',
  group: 'app-clinic',
  title: 'Batch operation | Enrollment in the clinic',
  preset: ['bulk'],
} as const

export function ClinicBatchView(props: ClinicBatchProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
