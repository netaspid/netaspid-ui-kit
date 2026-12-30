import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Assignee selection / Procurement. Supply a profile with three objects and three stages. */
export type SupplyOwnerProps = CompositionProps

const definition = {
  name: 'SupplyOwner',
  group: 'app-supply',
  title: 'Assignee selection | Procurement',
  preset: ['assign'],
} as const

export function SupplyOwnerView(props: SupplyOwnerProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
