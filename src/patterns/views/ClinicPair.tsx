import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Record comparison / Enrollment in the clinic. Supply a profile with three objects and three stages. */
export type ClinicPairProps = CompositionProps

const definition = {
  name: 'ClinicPair',
  group: 'app-clinic',
  title: 'Record comparison | Enrollment in the clinic',
  preset: ['compare'],
} as const

export function ClinicPairView(props: ClinicPairProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
