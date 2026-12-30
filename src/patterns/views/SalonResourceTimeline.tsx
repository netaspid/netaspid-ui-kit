import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Timeline / Salons and services. Supply a profile with three objects and three stages. */
export type SalonResourceTimelineProps = CompositionProps & NavigationProps

const definition = {
  name: 'SalonResourceTimeline',
  group: 'app-salon',
  title: 'Timeline | Salons and services',
  preset: ['special3'],
} as const

export function SalonResourceTimelineView(props: SalonResourceTimelineProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
