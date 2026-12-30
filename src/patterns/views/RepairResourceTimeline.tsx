import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Deadline / Repair of machinery. Supply a profile with three objects and three stages. */
export type RepairResourceTimelineProps = CompositionProps & NavigationProps

const definition = {
  name: 'RepairResourceTimeline',
  group: 'app-repair',
  title: 'Deadline | Repair of machinery',
  preset: ['special2'],
} as const

export function RepairResourceTimelineView(props: RepairResourceTimelineProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
