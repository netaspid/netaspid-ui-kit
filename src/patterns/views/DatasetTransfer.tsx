import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Ownership transfer / Data markup. Supply a profile with three objects and three stages. */
export type DatasetTransferProps = CompositionProps

const definition = {
  name: 'DatasetTransfer',
  group: 'app-dataset',
  title: 'Ownership transfer | Data markup',
  preset: ['handoff'],
} as const

export function DatasetTransferView(props: DatasetTransferProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
