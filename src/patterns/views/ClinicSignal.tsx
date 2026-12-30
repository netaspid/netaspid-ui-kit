import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Analytics dashboard / Enrollment in the clinic. Supply a profile with three objects and three stages. */
export type ClinicSignalProps = CompositionProps

const definition = {
  name: 'ClinicSignal',
  group: 'app-clinic',
  title: 'Analytics dashboard | Enrollment in the clinic',
  preset: ['trend'],
} as const

export function ClinicSignalView(props: ClinicSignalProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
