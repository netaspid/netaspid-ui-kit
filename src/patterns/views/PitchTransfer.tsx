import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Ownership transfer / Advertising agency. Supply a profile with three objects and three stages. */
export type PitchTransferProps = CompositionProps

const definition = {
  name: 'PitchTransfer',
  group: 'app-pitch',
  title: 'Ownership transfer | Advertising agency',
  preset: ['handoff'],
} as const

export function PitchTransferView(props: PitchTransferProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
