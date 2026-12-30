import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Calendar / Hotels. Supply a profile with three objects and three stages. */
export type HotelCalendarGridProps = CompositionProps & NavigationProps

const definition = {
  name: 'HotelCalendarGrid',
  group: 'app-hotel',
  title: 'Calendar | Hotels',
  preset: ['special1'],
} as const

export function HotelCalendarGridView(props: HotelCalendarGridProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
