import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Ownership transfer / Team resources. Supply a profile with three objects and three stages. */
export type SprintTransferProps = CompositionProps

const definition = {
  name: 'SprintTransfer',
  group: 'app-sprint',
  title: 'Ownership transfer | Team resources',
  preset: ['handoff'],
} as const

export function SprintTransferView(props: SprintTransferProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
