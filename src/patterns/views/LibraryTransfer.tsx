import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Ownership transfer / Library. Supply a profile with three objects and three stages. */
export type LibraryTransferProps = CompositionProps

const definition = {
  name: 'LibraryTransfer',
  group: 'app-library',
  title: 'Ownership transfer | Library',
  preset: ['handoff'],
} as const

export function LibraryTransferView(props: LibraryTransferProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
