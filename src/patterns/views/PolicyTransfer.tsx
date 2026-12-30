import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Ownership transfer / Insurance. Supply a profile with three objects and three stages. */
export type PolicyTransferProps = CompositionProps

const definition = {
  name: 'PolicyTransfer',
  group: 'app-policy',
  title: 'Ownership transfer | Insurance',
  preset: ['handoff'],
} as const

export function PolicyTransferView(props: PolicyTransferProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
