import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Ownership transfer / On-site service. Supply a profile with three objects and three stages. */
export type FieldTransferProps = CompositionProps

const definition = {
  name: 'FieldTransfer',
  group: 'app-field',
  title: 'Ownership transfer | On-site service',
  preset: ['handoff'],
} as const

export function FieldTransferView(props: FieldTransferProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
