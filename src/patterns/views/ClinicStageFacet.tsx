import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Stage filter / Enrollment in the clinic. Supply a profile with three objects and three stages. */
export type ClinicStageFacetProps = CompositionProps

const definition = {
  name: 'ClinicStageFacet',
  group: 'app-clinic',
  title: 'Stage filter | Enrollment in the clinic',
  preset: ['facet'],
} as const

export function ClinicStageFacetView(props: ClinicStageFacetProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
