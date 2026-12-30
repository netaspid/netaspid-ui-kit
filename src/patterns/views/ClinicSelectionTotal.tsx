import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Selection total / Enrollment in the clinic. Supply a profile with three objects and three stages. */
export type ClinicSelectionTotalProps = CompositionProps

const definition = {
  name: 'ClinicSelectionTotal',
  group: 'app-clinic',
  title: 'Selection total | Enrollment in the clinic',
  preset: ['sum'],
} as const

export function ClinicSelectionTotalView(props: ClinicSelectionTotalProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
