import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Assignee selection / Development of software. Supply a profile with three objects and three stages. */
export type DevOwnerProps = CompositionProps

const definition = {
  name: 'DevOwner',
  group: 'app-dev',
  title: 'Assignee selection | Development of software',
  preset: ['assign'],
} as const

export function DevOwnerView(props: DevOwnerProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
