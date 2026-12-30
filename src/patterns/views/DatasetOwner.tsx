import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Assignee selection / Data markup. Supply a profile with three objects and three stages. */
export type DatasetOwnerProps = CompositionProps

const definition = {
  name: 'DatasetOwner',
  group: 'app-dataset',
  title: 'Assignee selection | Data markup',
  preset: ['assign'],
} as const

export function DatasetOwnerView(props: DatasetOwnerProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
