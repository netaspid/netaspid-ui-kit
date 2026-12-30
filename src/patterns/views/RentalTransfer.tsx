import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Ownership transfer / Rental of equipment. Supply a profile with three objects and three stages. */
export type RentalTransferProps = CompositionProps

const definition = {
  name: 'RentalTransfer',
  group: 'app-rental',
  title: 'Ownership transfer | Rental of equipment',
  preset: ['handoff'],
} as const

export function RentalTransferView(props: RentalTransferProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
