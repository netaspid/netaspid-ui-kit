import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Ownership transfer / Banking. Supply a profile with three objects and three stages. */
export type AccountTransferProps = CompositionProps

const definition = {
  name: 'AccountTransfer',
  group: 'app-account',
  title: 'Ownership transfer | Banking',
  preset: ['handoff'],
} as const

export function AccountTransferView(props: AccountTransferProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
