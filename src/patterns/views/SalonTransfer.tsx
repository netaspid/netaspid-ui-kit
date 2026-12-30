import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Ownership transfer / Salons and services. Supply a profile with three objects and three stages. */
export type SalonTransferProps = CompositionProps

const definition = {
  name: 'SalonTransfer',
  group: 'app-salon',
  title: 'Ownership transfer | Salons and services',
  preset: ['handoff'],
} as const

export function SalonTransferView(props: SalonTransferProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
