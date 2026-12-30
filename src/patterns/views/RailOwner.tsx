import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Assignee selection / The railway. Supply a profile with three objects and three stages. */
export type RailOwnerProps = CompositionProps

const definition = {
  name: 'RailOwner',
  group: 'app-rail',
  title: 'Assignee selection | The railway',
  preset: ['assign'],
} as const

export function RailOwnerView(props: RailOwnerProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
