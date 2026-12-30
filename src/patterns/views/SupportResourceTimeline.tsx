import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Deadline / Support. Supply a profile with three objects and three stages. */
export type SupportResourceTimelineProps = CompositionProps & NavigationProps

const definition = {
  name: 'SupportResourceTimeline',
  group: 'app-support',
  title: 'Deadline | Support',
  preset: ['special2'],
} as const

export function SupportResourceTimelineView(props: SupportResourceTimelineProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
