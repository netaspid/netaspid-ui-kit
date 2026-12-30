import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Assignee selection / Team resources. Supply a profile with three objects and three stages. */
export type SprintOwnerProps = CompositionProps

const definition = {
  name: 'SprintOwner',
  group: 'app-sprint',
  title: 'Assignee selection | Team resources',
  preset: ['assign'],
} as const

export function SprintOwnerView(props: SprintOwnerProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
