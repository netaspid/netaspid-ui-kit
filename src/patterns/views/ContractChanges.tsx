import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Change preview / Contracts. Supply a profile with three objects and three stages. */
export type ContractChangesProps = CompositionProps

const definition = {
  name: 'ContractChanges',
  group: 'app-contract',
  title: 'Change preview | Contracts',
  preset: ['audit'],
} as const

export function ContractChangesView(props: ContractChangesProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
