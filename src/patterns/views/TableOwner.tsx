import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Assignee selection / Restaurant. Supply a profile with three objects and three stages. */
export type TableOwnerProps = CompositionProps

const definition = {
  name: 'TableOwner',
  group: 'app-table',
  title: 'Assignee selection | Restaurant',
  preset: ['assign'],
} as const

export function TableOwnerView(props: TableOwnerProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
