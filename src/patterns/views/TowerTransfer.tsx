import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Ownership transfer / Telecom. Supply a profile with three objects and three stages. */
export type TowerTransferProps = CompositionProps

const definition = {
  name: 'TowerTransfer',
  group: 'app-tower',
  title: 'Ownership transfer | Telecom',
  preset: ['handoff'],
} as const

export function TowerTransferView(props: TowerTransferProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
