import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Deadline / Staff selection. Supply a profile with three objects and three stages. */
export type RecruitResourceTimelineProps = CompositionProps & NavigationProps

const definition = {
  name: 'RecruitResourceTimeline',
  group: 'app-recruit',
  title: 'Deadline | Staff selection',
  preset: ['special2'],
} as const

export function RecruitResourceTimelineView(props: RecruitResourceTimelineProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
