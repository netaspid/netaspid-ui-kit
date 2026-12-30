import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Period forecast / Enrollment in the clinic. Supply a profile with three objects and three stages. */
export type ClinicProjectionProps = CompositionProps

const definition = {
  name: 'ClinicProjection',
  group: 'app-clinic',
  title: 'Period forecast | Enrollment in the clinic',
  preset: ['forecast'],
} as const

export function ClinicProjectionView(props: ClinicProjectionProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
