import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Ownership transfer / Parking. Supply a profile with three objects and three stages. */
export type ParkingTransferProps = CompositionProps

const definition = {
  name: 'ParkingTransfer',
  group: 'app-parking',
  title: 'Ownership transfer | Parking',
  preset: ['handoff'],
} as const

export function ParkingTransferView(props: ParkingTransferProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
