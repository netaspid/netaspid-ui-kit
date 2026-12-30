import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Ownership transfer / The railway. Supply a profile with three objects and three stages. */
export type RailTransferProps = CompositionProps

const definition = {
  name: 'RailTransfer',
  group: 'app-rail',
  title: 'Ownership transfer | The railway',
  preset: ['handoff'],
} as const

export function RailTransferView(props: RailTransferProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
