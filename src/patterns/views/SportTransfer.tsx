import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Ownership transfer / Sports clubs. Supply a profile with three objects and three stages. */
export type SportTransferProps = CompositionProps

const definition = {
  name: 'SportTransfer',
  group: 'app-sport',
  title: 'Ownership transfer | Sports clubs',
  preset: ['handoff'],
} as const

export function SportTransferView(props: SportTransferProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
