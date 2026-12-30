import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Review / Contracts. Supply a profile with three objects and three stages. */
export type ContractTriStateCheckboxProps = CompositionProps & NavigationProps

const definition = {
  name: 'ContractTriStateCheckbox',
  group: 'app-contract',
  title: 'Review | Contracts',
  preset: ['special1'],
} as const

export function ContractTriStateCheckboxView(props: ContractTriStateCheckboxProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
