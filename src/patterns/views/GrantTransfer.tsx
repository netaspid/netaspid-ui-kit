import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Ownership transfer / Grants. Supply a profile with three objects and three stages. */
export type GrantTransferProps = CompositionProps

const definition = {
  name: 'GrantTransfer',
  group: 'app-grant',
  title: 'Ownership transfer | Grants',
  preset: ['handoff'],
} as const

export function GrantTransferView(props: GrantTransferProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
