import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Timeline / Sports clubs. Supply a profile with three objects and three stages. */
export type SportResourceTimelineProps = CompositionProps & NavigationProps

const definition = {
  name: 'SportResourceTimeline',
  group: 'app-sport',
  title: 'Timeline | Sports clubs',
  preset: ['special3'],
} as const

export function SportResourceTimelineView(props: SportResourceTimelineProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
