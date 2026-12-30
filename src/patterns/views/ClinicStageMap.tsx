import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Transition matrix / Enrollment in the clinic. Supply a profile with three objects and three stages. */
export type ClinicStageMapProps = CompositionProps

const definition = {
  name: 'ClinicStageMap',
  group: 'app-clinic',
  title: 'Transition matrix | Enrollment in the clinic',
  preset: ['matrix'],
} as const

export function ClinicStageMapView(props: ClinicStageMapProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
