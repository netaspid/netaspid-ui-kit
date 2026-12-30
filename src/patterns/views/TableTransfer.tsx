import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Ownership transfer / Restaurant. Supply a profile with three objects and three stages. */
export type TableTransferProps = CompositionProps

const definition = {
  name: 'TableTransfer',
  group: 'app-table',
  title: 'Ownership transfer | Restaurant',
  preset: ['handoff'],
} as const

export function TableTransferView(props: TableTransferProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
