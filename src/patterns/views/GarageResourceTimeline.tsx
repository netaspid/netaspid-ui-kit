import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Timeline / Autoservice. Supply a profile with three objects and three stages. */
export type GarageResourceTimelineProps = CompositionProps & NavigationProps

const definition = {
  name: 'GarageResourceTimeline',
  group: 'app-garage',
  title: 'Timeline | Autoservice',
  preset: ['special3'],
} as const

export function GarageResourceTimelineView(props: GarageResourceTimelineProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
