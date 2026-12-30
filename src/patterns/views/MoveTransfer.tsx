import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Ownership transfer / Relocations. Supply a profile with three objects and three stages. */
export type MoveTransferProps = CompositionProps

const definition = {
  name: 'MoveTransfer',
  group: 'app-move',
  title: 'Ownership transfer | Relocations',
  preset: ['handoff'],
} as const

export function MoveTransferView(props: MoveTransferProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
