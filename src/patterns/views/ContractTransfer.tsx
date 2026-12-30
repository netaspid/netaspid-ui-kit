import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Ownership transfer / Contracts. Supply a profile with three objects and three stages. */
export type ContractTransferProps = CompositionProps

const definition = {
  name: 'ContractTransfer',
  group: 'app-contract',
  title: 'Ownership transfer | Contracts',
  preset: ['handoff'],
} as const

export function ContractTransferView(props: ContractTransferProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
