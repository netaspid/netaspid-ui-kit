import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Channels / Parking. Supply a profile with three objects and three stages. */
export type ParkingToggleGroupProps = CompositionProps & NavigationProps

const definition = {
  name: 'ParkingToggleGroup',
  group: 'app-parking',
  title: 'Channels | Parking',
  preset: ['special4'],
} as const

export function ParkingToggleGroupView(props: ParkingToggleGroupProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
