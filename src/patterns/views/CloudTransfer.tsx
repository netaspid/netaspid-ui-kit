import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Ownership transfer / Cloud resources. Supply a profile with three objects and three stages. */
export type CloudTransferProps = CompositionProps

const definition = {
  name: 'CloudTransfer',
  group: 'app-cloud',
  title: 'Ownership transfer | Cloud resources',
  preset: ['handoff'],
} as const

export function CloudTransferView(props: CloudTransferProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
