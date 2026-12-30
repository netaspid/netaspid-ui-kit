import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Assignee selection / Sports clubs. Supply a profile with three objects and three stages. */
export type SportOwnerProps = CompositionProps

const definition = {
  name: 'SportOwner',
  group: 'app-sport',
  title: 'Assignee selection | Sports clubs',
  preset: ['assign'],
} as const

export function SportOwnerView(props: SportOwnerProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
