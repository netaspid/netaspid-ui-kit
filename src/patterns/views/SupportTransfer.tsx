import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Ownership transfer / Support. Supply a profile with three objects and three stages. */
export type SupportTransferProps = CompositionProps

const definition = {
  name: 'SupportTransfer',
  group: 'app-support',
  title: 'Ownership transfer | Support',
  preset: ['handoff'],
} as const

export function SupportTransferView(props: SupportTransferProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
