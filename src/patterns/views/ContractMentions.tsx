import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Editing / Contracts. Supply a profile with three objects and three stages. */
export type ContractMentionsProps = CompositionProps & NavigationProps

const definition = {
  name: 'ContractMentions',
  group: 'app-contract',
  title: 'Editing | Contracts',
  preset: ['special2'],
} as const

export function ContractMentionsView(props: ContractMentionsProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
