import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Assignee selection / Insurance. Supply a profile with three objects and three stages. */
export type PolicyOwnerProps = CompositionProps

const definition = {
  name: 'PolicyOwner',
  group: 'app-policy',
  title: 'Assignee selection | Insurance',
  preset: ['assign'],
} as const

export function PolicyOwnerView(props: PolicyOwnerProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
