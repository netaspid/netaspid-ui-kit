import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Assignee selection / Fleet management. Supply a profile with three objects and three stages. */
export type FleetOwnerProps = CompositionProps

const definition = {
  name: 'FleetOwner',
  group: 'app-fleet',
  title: 'Assignee selection | Fleet management',
  preset: ['assign'],
} as const

export function FleetOwnerView(props: FleetOwnerProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
