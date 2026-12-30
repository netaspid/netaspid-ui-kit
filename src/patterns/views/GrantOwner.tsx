import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Assignee selection / Grants. Supply a profile with three objects and three stages. */
export type GrantOwnerProps = CompositionProps

const definition = {
  name: 'GrantOwner',
  group: 'app-grant',
  title: 'Assignee selection | Grants',
  preset: ['assign'],
} as const

export function GrantOwnerView(props: GrantOwnerProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
