import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Ownership transfer / Greenhouses. Supply a profile with three objects and three stages. */
export type AgroTransferProps = CompositionProps

const definition = {
  name: 'AgroTransfer',
  group: 'app-agro',
  title: 'Ownership transfer | Greenhouses',
  preset: ['handoff'],
} as const

export function AgroTransferView(props: AgroTransferProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
