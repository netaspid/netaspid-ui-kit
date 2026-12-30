import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Status action / Parking. Supply a profile with three objects and three stages. */
export type ParkingStatusActionProps = CompositionProps

const definition = {
  name: 'ParkingStatusAction',
  group: 'app-parking',
  title: 'Status action | Parking',
  preset: ['action'],
} as const

export function ParkingStatusActionView(props: ParkingStatusActionProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
