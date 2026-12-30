import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Ownership transfer / The power grid. Supply a profile with three objects and three stages. */
export type GridTransferProps = CompositionProps

const definition = {
  name: 'GridTransfer',
  group: 'app-grid',
  title: 'Ownership transfer | The power grid',
  preset: ['handoff'],
} as const

export function GridTransferView(props: GridTransferProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
