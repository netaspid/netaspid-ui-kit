import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Baseline deviation / Contracts. Supply a profile with three objects and three stages. */
export type ContractValueFieldProps = CompositionProps

const definition = {
  name: 'ContractValueField',
  group: 'app-contract',
  title: 'Baseline deviation | Contracts',
  preset: ['unit'],
} as const

export function ContractValueFieldView(props: ContractValueFieldProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
