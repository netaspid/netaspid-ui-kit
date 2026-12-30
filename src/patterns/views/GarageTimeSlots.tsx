import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Slots / Autoservice. Supply a profile with three objects and three stages. */
export type GarageTimeSlotsProps = CompositionProps & NavigationProps

const definition = {
  name: 'GarageTimeSlots',
  group: 'app-garage',
  title: 'Slots | Autoservice',
  preset: ['special0'],
} as const

export function GarageTimeSlotsView(props: GarageTimeSlotsProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
