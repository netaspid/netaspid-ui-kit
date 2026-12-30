import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Timeline / Hotels. Supply a profile with three objects and three stages. */
export type HotelResourceTimelineProps = CompositionProps & NavigationProps

const definition = {
  name: 'HotelResourceTimeline',
  group: 'app-hotel',
  title: 'Timeline | Hotels',
  preset: ['special3'],
} as const

export function HotelResourceTimelineView(props: HotelResourceTimelineProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
