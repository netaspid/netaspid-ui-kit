import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Ownership transfer / Water supply. Supply a profile with three objects and three stages. */
export type WaterTransferProps = CompositionProps

const definition = {
  name: 'WaterTransfer',
  group: 'app-water',
  title: 'Ownership transfer | Water supply',
  preset: ['handoff'],
} as const

export function WaterTransferView(props: WaterTransferProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
