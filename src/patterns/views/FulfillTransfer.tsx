import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Ownership transfer / Warehouse and equipment. Supply a profile with three objects and three stages. */
export type FulfillTransferProps = CompositionProps

const definition = {
  name: 'FulfillTransfer',
  group: 'app-fulfill',
  title: 'Ownership transfer | Warehouse and equipment',
  preset: ['handoff'],
} as const

export function FulfillTransferView(props: FulfillTransferProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
