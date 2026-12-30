import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Ownership transfer / Fleet management. Supply a profile with three objects and three stages. */
export type FleetTransferProps = CompositionProps

const definition = {
  name: 'FleetTransfer',
  group: 'app-fleet',
  title: 'Ownership transfer | Fleet management',
  preset: ['handoff'],
} as const

export function FleetTransferView(props: FleetTransferProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
