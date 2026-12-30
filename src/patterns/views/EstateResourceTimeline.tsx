import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Deadline / Real estate. Supply a profile with three objects and three stages. */
export type EstateResourceTimelineProps = CompositionProps & NavigationProps

const definition = {
  name: 'EstateResourceTimeline',
  group: 'app-estate',
  title: 'Deadline | Real estate',
  preset: ['special2'],
} as const

export function EstateResourceTimelineView(props: EstateResourceTimelineProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
