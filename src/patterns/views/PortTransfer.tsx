import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Ownership transfer / Maritime logistics. Supply a profile with three objects and three stages. */
export type PortTransferProps = CompositionProps

const definition = {
  name: 'PortTransfer',
  group: 'app-port',
  title: 'Ownership transfer | Maritime logistics',
  preset: ['handoff'],
} as const

export function PortTransferView(props: PortTransferProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
