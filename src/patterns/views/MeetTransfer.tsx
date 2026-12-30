import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Ownership transfer / Negotiating. Supply a profile with three objects and three stages. */
export type MeetTransferProps = CompositionProps

const definition = {
  name: 'MeetTransfer',
  group: 'app-meet',
  title: 'Ownership transfer | Negotiating',
  preset: ['handoff'],
} as const

export function MeetTransferView(props: MeetTransferProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
