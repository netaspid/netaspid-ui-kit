import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Ownership transfer / Hotels. Supply a profile with three objects and three stages. */
export type HotelTransferProps = CompositionProps

const definition = {
  name: 'HotelTransfer',
  group: 'app-hotel',
  title: 'Ownership transfer | Hotels',
  preset: ['handoff'],
} as const

export function HotelTransferView(props: HotelTransferProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
