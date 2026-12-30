import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Ownership transfer / Real estate. Supply a profile with three objects and three stages. */
export type EstateTransferProps = CompositionProps

const definition = {
  name: 'EstateTransfer',
  group: 'app-estate',
  title: 'Ownership transfer | Real estate',
  preset: ['handoff'],
} as const

export function EstateTransferView(props: EstateTransferProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
