import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Item details / Parking. Supply a profile with three objects and three stages. */
export type ParkingIdentityProps = CompositionProps

const definition = {
  name: 'ParkingIdentity',
  group: 'app-parking',
  title: 'Item details | Parking',
  preset: ['identity'],
} as const

export function ParkingIdentityView(props: ParkingIdentityProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
