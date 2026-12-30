import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Calendar / Enrollment in the clinic. Supply a profile with three objects and three stages. */
export type ClinicCalendarGridProps = CompositionProps & NavigationProps

const definition = {
  name: 'ClinicCalendarGrid',
  group: 'app-clinic',
  title: 'Calendar | Enrollment in the clinic',
  preset: ['special1'],
} as const

export function ClinicCalendarGridView(props: ClinicCalendarGridProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
