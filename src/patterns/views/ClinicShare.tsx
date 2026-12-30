import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Metric breakdown / Enrollment in the clinic. Supply a profile with three objects and three stages. */
export type ClinicShareProps = CompositionProps

const definition = {
  name: 'ClinicShare',
  group: 'app-clinic',
  title: 'Metric breakdown | Enrollment in the clinic',
  preset: ['split'],
} as const

export function ClinicShareView(props: ClinicShareProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
