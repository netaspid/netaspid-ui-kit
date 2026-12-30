import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Completeness check / Enrollment in the clinic. Supply a profile with three objects and three stages. */
export type ClinicChecklistProps = CompositionProps

const definition = {
  name: 'ClinicChecklist',
  group: 'app-clinic',
  title: 'Completeness check | Enrollment in the clinic',
  preset: ['quality'],
} as const

export function ClinicChecklistView(props: ClinicChecklistProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
