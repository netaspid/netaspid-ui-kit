import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Ownership transfer / Reverse logistics. Supply a profile with three objects and three stages. */
export type ReturnsTransferProps = CompositionProps

const definition = {
  name: 'ReturnsTransfer',
  group: 'app-returns',
  title: 'Ownership transfer | Reverse logistics',
  preset: ['handoff'],
} as const

export function ReturnsTransferView(props: ReturnsTransferProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
