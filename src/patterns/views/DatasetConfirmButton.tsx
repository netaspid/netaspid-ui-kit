import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Confirmation / Data markup. Supply a profile with three objects and three stages. */
export type DatasetConfirmButtonProps = CompositionProps & NavigationProps

const definition = {
  name: 'DatasetConfirmButton',
  group: 'app-dataset',
  title: 'Confirmation | Data markup',
  preset: ['special3'],
} as const

export function DatasetConfirmButtonView(props: DatasetConfirmButtonProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
