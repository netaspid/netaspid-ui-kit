import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Ownership transfer / Museum funds. Supply a profile with three objects and three stages. */
export type MuseumTransferProps = CompositionProps

const definition = {
  name: 'MuseumTransfer',
  group: 'app-museum',
  title: 'Ownership transfer | Museum funds',
  preset: ['handoff'],
} as const

export function MuseumTransferView(props: MuseumTransferProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
