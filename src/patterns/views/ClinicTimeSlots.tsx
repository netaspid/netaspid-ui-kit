import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Slots / Enrollment in the clinic. Supply a profile with three objects and three stages. */
export type ClinicTimeSlotsProps = CompositionProps & NavigationProps

const definition = {
  name: 'ClinicTimeSlots',
  group: 'app-clinic',
  title: 'Slots | Enrollment in the clinic',
  preset: ['special0'],
} as const

export function ClinicTimeSlotsView(props: ClinicTimeSlotsProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
