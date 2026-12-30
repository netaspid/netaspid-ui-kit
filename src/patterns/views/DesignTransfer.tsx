import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Ownership transfer / Designing. Supply a profile with three objects and three stages. */
export type DesignTransferProps = CompositionProps

const definition = {
  name: 'DesignTransfer',
  group: 'app-design',
  title: 'Ownership transfer | Designing',
  preset: ['handoff'],
} as const

export function DesignTransferView(props: DesignTransferProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
