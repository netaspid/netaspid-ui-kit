import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Assignee selection / The power grid. Supply a profile with three objects and three stages. */
export type GridOwnerProps = CompositionProps

const definition = {
  name: 'GridOwner',
  group: 'app-grid',
  title: 'Assignee selection | The power grid',
  preset: ['assign'],
} as const

export function GridOwnerView(props: GridOwnerProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
