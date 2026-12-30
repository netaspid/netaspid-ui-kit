import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Assignee selection / Air quality. Supply a profile with three objects and three stages. */
export type AirOwnerProps = CompositionProps

const definition = {
  name: 'AirOwner',
  group: 'app-air',
  title: 'Assignee selection | Air quality',
  preset: ['assign'],
} as const

export function AirOwnerView(props: AirOwnerProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
