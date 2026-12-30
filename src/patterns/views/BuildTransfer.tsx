import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Ownership transfer / Assembling systems. Supply a profile with three objects and three stages. */
export type BuildTransferProps = CompositionProps

const definition = {
  name: 'BuildTransfer',
  group: 'app-build',
  title: 'Ownership transfer | Assembling systems',
  preset: ['handoff'],
} as const

export function BuildTransferView(props: BuildTransferProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
