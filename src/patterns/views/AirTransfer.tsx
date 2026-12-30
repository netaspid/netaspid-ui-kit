import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Ownership transfer / Air quality. Supply a profile with three objects and three stages. */
export type AirTransferProps = CompositionProps

const definition = {
  name: 'AirTransfer',
  group: 'app-air',
  title: 'Ownership transfer | Air quality',
  preset: ['handoff'],
} as const

export function AirTransferView(props: AirTransferProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
