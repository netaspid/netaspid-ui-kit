import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Assignee selection / Maritime logistics. Supply a profile with three objects and three stages. */
export type PortOwnerProps = CompositionProps

const definition = {
  name: 'PortOwner',
  group: 'app-port',
  title: 'Assignee selection | Maritime logistics',
  preset: ['assign'],
} as const

export function PortOwnerView(props: PortOwnerProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
