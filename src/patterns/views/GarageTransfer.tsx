import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Ownership transfer / Autoservice. Supply a profile with three objects and three stages. */
export type GarageTransferProps = CompositionProps

const definition = {
  name: 'GarageTransfer',
  group: 'app-garage',
  title: 'Ownership transfer | Autoservice',
  preset: ['handoff'],
} as const

export function GarageTransferView(props: GarageTransferProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
