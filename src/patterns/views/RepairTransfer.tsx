import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Ownership transfer / Repair of machinery. Supply a profile with three objects and three stages. */
export type RepairTransferProps = CompositionProps

const definition = {
  name: 'RepairTransfer',
  group: 'app-repair',
  title: 'Ownership transfer | Repair of machinery',
  preset: ['handoff'],
} as const

export function RepairTransferView(props: RepairTransferProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
