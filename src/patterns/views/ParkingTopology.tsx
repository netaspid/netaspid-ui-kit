import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Links / Parking. Supply a profile with three objects and three stages. */
export type ParkingTopologyProps = CompositionProps & NavigationProps

const definition = {
  name: 'ParkingTopology',
  group: 'app-parking',
  title: 'Links | Parking',
  preset: ['special5'],
} as const

export function ParkingTopologyView(props: ParkingTopologyProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
