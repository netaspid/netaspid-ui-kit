import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Assignee selection / Support. Supply a profile with three objects and three stages. */
export type SupportOwnerProps = CompositionProps

const definition = {
  name: 'SupportOwner',
  group: 'app-support',
  title: 'Assignee selection | Support',
  preset: ['assign'],
} as const

export function SupportOwnerView(props: SupportOwnerProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
