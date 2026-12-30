import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Ownership transfer / Publisher. Supply a profile with three objects and three stages. */
export type AuthorTransferProps = CompositionProps

const definition = {
  name: 'AuthorTransfer',
  group: 'app-author',
  title: 'Ownership transfer | Publisher',
  preset: ['handoff'],
} as const

export function AuthorTransferView(props: AuthorTransferProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
