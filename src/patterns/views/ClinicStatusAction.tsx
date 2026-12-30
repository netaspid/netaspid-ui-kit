import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Status action / Enrollment in the clinic. Supply a profile with three objects and three stages. */
export type ClinicStatusActionProps = CompositionProps

const definition = {
  name: 'ClinicStatusAction',
  group: 'app-clinic',
  title: 'Status action | Enrollment in the clinic',
  preset: ['action'],
} as const

export function ClinicStatusActionView(props: ClinicStatusActionProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
