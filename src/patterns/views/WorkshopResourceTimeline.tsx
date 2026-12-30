import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Deadline / Production. Supply a profile with three objects and three stages. */
export type WorkshopResourceTimelineProps = CompositionProps & NavigationProps

const definition = {
  name: 'WorkshopResourceTimeline',
  group: 'app-workshop',
  title: 'Deadline | Production',
  preset: ['special2'],
} as const

export function WorkshopResourceTimelineView(props: WorkshopResourceTimelineProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
