import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Related item / Enrollment in the clinic. Supply a profile with three objects and three stages. */
export type ClinicRelationProps = CompositionProps

const definition = {
  name: 'ClinicRelation',
  group: 'app-clinic',
  title: 'Related item | Enrollment in the clinic',
  preset: ['relation'],
} as const

export function ClinicRelationView(props: ClinicRelationProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
