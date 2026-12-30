import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Ownership transfer / Transportation. Supply a profile with three objects and three stages. */
export type CargoTransferProps = CompositionProps

const definition = {
  name: 'CargoTransfer',
  group: 'app-cargo',
  title: 'Ownership transfer | Transportation',
  preset: ['handoff'],
} as const

export function CargoTransferView(props: CargoTransferProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
