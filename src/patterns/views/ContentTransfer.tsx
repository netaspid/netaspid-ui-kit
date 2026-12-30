import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Ownership transfer / Editorial. Supply a profile with three objects and three stages. */
export type ContentTransferProps = CompositionProps

const definition = {
  name: 'ContentTransfer',
  group: 'app-content',
  title: 'Ownership transfer | Editorial',
  preset: ['handoff'],
} as const

export function ContentTransferView(props: ContentTransferProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
