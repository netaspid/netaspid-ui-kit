import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Assignee selection / Parking. Supply a profile with three objects and three stages. */
export type ParkingOwnerProps = CompositionProps

const definition = {
  name: 'ParkingOwner',
  group: 'app-parking',
  title: 'Assignee selection | Parking',
  preset: ['assign'],
} as const

export function ParkingOwnerView(props: ParkingOwnerProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
