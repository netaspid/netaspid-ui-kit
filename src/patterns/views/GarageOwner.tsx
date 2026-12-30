import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Assignee selection / Autoservice. Supply a profile with three objects and three stages. */
export type GarageOwnerProps = CompositionProps

const definition = {
  name: 'GarageOwner',
  group: 'app-garage',
  title: 'Assignee selection | Autoservice',
  preset: ['assign'],
} as const

export function GarageOwnerView(props: GarageOwnerProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
