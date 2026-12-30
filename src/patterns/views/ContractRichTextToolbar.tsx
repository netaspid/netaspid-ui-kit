import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Note / Contracts. Supply a profile with three objects and three stages. */
export type ContractRichTextToolbarProps = CompositionProps & NavigationProps

const definition = {
  name: 'ContractRichTextToolbar',
  group: 'app-contract',
  title: 'Note | Contracts',
  preset: ['special4'],
} as const

export function ContractRichTextToolbarView(props: ContractRichTextToolbarProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
