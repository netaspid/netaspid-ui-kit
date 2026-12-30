import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Ownership transfer / Production. Supply a profile with three objects and three stages. */
export type WorkshopTransferProps = CompositionProps

const definition = {
  name: 'WorkshopTransfer',
  group: 'app-workshop',
  title: 'Ownership transfer | Production',
  preset: ['handoff'],
} as const

export function WorkshopTransferView(props: WorkshopTransferProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
