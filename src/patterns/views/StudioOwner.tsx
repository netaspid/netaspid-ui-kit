import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Assignee selection / Photo studios. Supply a profile with three objects and three stages. */
export type StudioOwnerProps = CompositionProps

const definition = {
  name: 'StudioOwner',
  group: 'app-studio',
  title: 'Assignee selection | Photo studios',
  preset: ['assign'],
} as const

export function StudioOwnerView(props: StudioOwnerProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
