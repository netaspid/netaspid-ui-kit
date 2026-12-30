import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Baseline deviation / Enrollment in the clinic. Supply a profile with three objects and three stages. */
export type ClinicValueFieldProps = CompositionProps

const definition = {
  name: 'ClinicValueField',
  group: 'app-clinic',
  title: 'Baseline deviation | Enrollment in the clinic',
  preset: ['unit'],
} as const

export function ClinicValueFieldView(props: ClinicValueFieldProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
