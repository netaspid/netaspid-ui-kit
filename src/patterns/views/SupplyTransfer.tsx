import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Ownership transfer / Procurement. Supply a profile with three objects and three stages. */
export type SupplyTransferProps = CompositionProps

const definition = {
  name: 'SupplyTransfer',
  group: 'app-supply',
  title: 'Ownership transfer | Procurement',
  preset: ['handoff'],
} as const

export function SupplyTransferView(props: SupplyTransferProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
