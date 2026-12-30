import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Item lookup / Enrollment in the clinic. Supply a profile with three objects and three stages. */
export type ClinicLookupProps = CompositionProps

const definition = {
  name: 'ClinicLookup',
  group: 'app-clinic',
  title: 'Item lookup | Enrollment in the clinic',
  preset: ['finder'],
} as const

export function ClinicLookupView(props: ClinicLookupProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
