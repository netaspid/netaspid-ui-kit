import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Ownership transfer / Printing. Supply a profile with three objects and three stages. */
export type PrintTransferProps = CompositionProps

const definition = {
  name: 'PrintTransfer',
  group: 'app-print',
  title: 'Ownership transfer | Printing',
  preset: ['handoff'],
} as const

export function PrintTransferView(props: PrintTransferProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
