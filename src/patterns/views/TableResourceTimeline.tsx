import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Timeline / Restaurant. Supply a profile with three objects and three stages. */
export type TableResourceTimelineProps = CompositionProps & NavigationProps

const definition = {
  name: 'TableResourceTimeline',
  group: 'app-table',
  title: 'Timeline | Restaurant',
  preset: ['special3'],
} as const

export function TableResourceTimelineView(props: TableResourceTimelineProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
