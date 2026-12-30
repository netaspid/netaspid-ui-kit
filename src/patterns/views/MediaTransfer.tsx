import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Ownership transfer / Media planning. Supply a profile with three objects and three stages. */
export type MediaTransferProps = CompositionProps

const definition = {
  name: 'MediaTransfer',
  group: 'app-media',
  title: 'Ownership transfer | Media planning',
  preset: ['handoff'],
} as const

export function MediaTransferView(props: MediaTransferProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
