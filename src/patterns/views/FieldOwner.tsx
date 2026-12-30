import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Assignee selection / On-site service. Supply a profile with three objects and three stages. */
export type FieldOwnerProps = CompositionProps

const definition = {
  name: 'FieldOwner',
  group: 'app-field',
  title: 'Assignee selection | On-site service',
  preset: ['assign'],
} as const

export function FieldOwnerView(props: FieldOwnerProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
