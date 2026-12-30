import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Ownership transfer / Courier delivery. Supply a profile with three objects and three stages. */
export type CourierTransferProps = CompositionProps

const definition = {
  name: 'CourierTransfer',
  group: 'app-courier',
  title: 'Ownership transfer | Courier delivery',
  preset: ['handoff'],
} as const

export function CourierTransferView(props: CourierTransferProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
