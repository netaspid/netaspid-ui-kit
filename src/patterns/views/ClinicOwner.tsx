import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Assignee selection / Enrollment in the clinic. Supply a profile with three objects and three stages. */
export type ClinicOwnerProps = CompositionProps

const definition = {
  name: 'ClinicOwner',
  group: 'app-clinic',
  title: 'Assignee selection | Enrollment in the clinic',
  preset: ['assign'],
} as const

export function ClinicOwnerView(props: ClinicOwnerProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
