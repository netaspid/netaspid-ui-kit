import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** History / Parking. Supply a profile with three objects and three stages. */
export type ParkingEventRibbonProps = CompositionProps & NavigationProps

const definition = {
  name: 'ParkingEventRibbon',
  group: 'app-parking',
  title: 'History | Parking',
  preset: ['special3'],
} as const

export function ParkingEventRibbonView(props: ParkingEventRibbonProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
