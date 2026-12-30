import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Deadline / Staff adaptation. Supply a profile with three objects and three stages. */
export type OnboardResourceTimelineProps = CompositionProps & NavigationProps

const definition = {
  name: 'OnboardResourceTimeline',
  group: 'app-onboard',
  title: 'Deadline | Staff adaptation',
  preset: ['special2'],
} as const

export function OnboardResourceTimelineView(props: OnboardResourceTimelineProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
