import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Ownership transfer / Photo studios. Supply a profile with three objects and three stages. */
export type StudioTransferProps = CompositionProps

const definition = {
  name: 'StudioTransfer',
  group: 'app-studio',
  title: 'Ownership transfer | Photo studios',
  preset: ['handoff'],
} as const

export function StudioTransferView(props: StudioTransferProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
