import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Difference / Contracts. Supply a profile with three objects and three stages. */
export type ContractDiffViewerProps = CompositionProps & NavigationProps

const definition = {
  name: 'ContractDiffViewer',
  group: 'app-contract',
  title: 'Difference | Contracts',
  preset: ['special0'],
} as const

export function ContractDiffViewerView(props: ContractDiffViewerProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
