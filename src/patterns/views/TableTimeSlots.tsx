import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Slots / Restaurant. Supply a profile with three objects and three stages. */
export type TableTimeSlotsProps = CompositionProps & NavigationProps

const definition = {
  name: 'TableTimeSlots',
  group: 'app-table',
  title: 'Slots | Restaurant',
  preset: ['special0'],
} as const

export function TableTimeSlotsView(props: TableTimeSlotsProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
