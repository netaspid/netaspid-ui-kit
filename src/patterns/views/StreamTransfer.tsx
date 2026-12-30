import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Ownership transfer / Streaming. Supply a profile with three objects and three stages. */
export type StreamTransferProps = CompositionProps

const definition = {
  name: 'StreamTransfer',
  group: 'app-stream',
  title: 'Ownership transfer | Streaming',
  preset: ['handoff'],
} as const

export function StreamTransferView(props: StreamTransferProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
