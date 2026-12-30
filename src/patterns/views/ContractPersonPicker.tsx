import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Expert / Contracts. Supply a profile with three objects and three stages. */
export type ContractPersonPickerProps = CompositionProps & NavigationProps

const definition = {
  name: 'ContractPersonPicker',
  group: 'app-contract',
  title: 'Expert | Contracts',
  preset: ['special5'],
} as const

export function ContractPersonPickerView(props: ContractPersonPickerProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
