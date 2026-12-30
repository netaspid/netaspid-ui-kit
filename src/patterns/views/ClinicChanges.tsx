import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Change preview / Enrollment in the clinic. Supply a profile with three objects and three stages. */
export type ClinicChangesProps = CompositionProps

const definition = {
  name: 'ClinicChanges',
  group: 'app-clinic',
  title: 'Change preview | Enrollment in the clinic',
  preset: ['audit'],
} as const

export function ClinicChangesView(props: ClinicChangesProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
