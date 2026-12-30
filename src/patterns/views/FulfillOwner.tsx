import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Assignee selection / Warehouse and equipment. Supply a profile with three objects and three stages. */
export type FulfillOwnerProps = CompositionProps

const definition = {
  name: 'FulfillOwner',
  group: 'app-fulfill',
  title: 'Assignee selection | Warehouse and equipment',
  preset: ['assign'],
} as const

export function FulfillOwnerView(props: FulfillOwnerProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
