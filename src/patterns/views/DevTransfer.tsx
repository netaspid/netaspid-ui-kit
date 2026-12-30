import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Ownership transfer / Development of software. Supply a profile with three objects and three stages. */
export type DevTransferProps = CompositionProps

const definition = {
  name: 'DevTransfer',
  group: 'app-dev',
  title: 'Ownership transfer | Development of software',
  preset: ['handoff'],
} as const

export function DevTransferView(props: DevTransferProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
