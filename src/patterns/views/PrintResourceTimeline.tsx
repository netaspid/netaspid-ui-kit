import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Deadline / Printing. Supply a profile with three objects and three stages. */
export type PrintResourceTimelineProps = CompositionProps & NavigationProps

const definition = {
  name: 'PrintResourceTimeline',
  group: 'app-print',
  title: 'Deadline | Printing',
  preset: ['special2'],
} as const

export function PrintResourceTimelineView(props: PrintResourceTimelineProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
