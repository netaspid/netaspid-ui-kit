import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Period forecast / Contracts. Supply a profile with three objects and three stages. */
export type ContractProjectionProps = CompositionProps

const definition = {
  name: 'ContractProjection',
  group: 'app-contract',
  title: 'Period forecast | Contracts',
  preset: ['forecast'],
} as const

export function ContractProjectionView(props: ContractProjectionProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
