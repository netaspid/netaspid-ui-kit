import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Timeline / Enrollment in the clinic. Supply a profile with three objects and three stages. */
export type ClinicResourceTimelineProps = CompositionProps & NavigationProps

const definition = {
  name: 'ClinicResourceTimeline',
  group: 'app-clinic',
  title: 'Timeline | Enrollment in the clinic',
  preset: ['special3'],
} as const

export function ClinicResourceTimelineView(props: ClinicResourceTimelineProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
