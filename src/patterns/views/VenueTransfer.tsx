import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Ownership transfer / Tickets and events. Supply a profile with three objects and three stages. */
export type VenueTransferProps = CompositionProps

const definition = {
  name: 'VenueTransfer',
  group: 'app-venue',
  title: 'Ownership transfer | Tickets and events',
  preset: ['handoff'],
} as const

export function VenueTransferView(props: VenueTransferProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
