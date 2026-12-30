import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Threshold check / Enrollment in the clinic. Supply a profile with three objects and three stages. */
export type ClinicThresholdProps = CompositionProps

const definition = {
  name: 'ClinicThreshold',
  group: 'app-clinic',
  title: 'Threshold check | Enrollment in the clinic',
  preset: ['limit'],
} as const

export function ClinicThresholdView(props: ClinicThresholdProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
