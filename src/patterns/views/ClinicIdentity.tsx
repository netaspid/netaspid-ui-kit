import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Item details / Enrollment in the clinic. Supply a profile with three objects and three stages. */
export type ClinicIdentityProps = CompositionProps

const definition = {
  name: 'ClinicIdentity',
  group: 'app-clinic',
  title: 'Item details | Enrollment in the clinic',
  preset: ['identity'],
} as const

export function ClinicIdentityView(props: ClinicIdentityProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
