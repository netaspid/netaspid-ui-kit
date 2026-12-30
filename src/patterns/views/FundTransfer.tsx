import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Ownership transfer / Charity. Supply a profile with three objects and three stages. */
export type FundTransferProps = CompositionProps

const definition = {
  name: 'FundTransfer',
  group: 'app-fund',
  title: 'Ownership transfer | Charity',
  preset: ['handoff'],
} as const

export function FundTransferView(props: FundTransferProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
