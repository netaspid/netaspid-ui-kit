import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Confirmation / Contracts. Supply a profile with three objects and three stages. */
export type ContractConfirmButtonProps = CompositionProps & NavigationProps

const definition = {
  name: 'ContractConfirmButton',
  group: 'app-contract',
  title: 'Confirmation | Contracts',
  preset: ['special3'],
} as const

export function ContractConfirmButtonView(props: ContractConfirmButtonProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
