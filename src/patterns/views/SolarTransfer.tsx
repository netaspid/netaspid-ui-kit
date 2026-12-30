import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Ownership transfer / Solar power. Supply a profile with three objects and three stages. */
export type SolarTransferProps = CompositionProps

const definition = {
  name: 'SolarTransfer',
  group: 'app-solar',
  title: 'Ownership transfer | Solar power',
  preset: ['handoff'],
} as const

export function SolarTransferView(props: SolarTransferProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
