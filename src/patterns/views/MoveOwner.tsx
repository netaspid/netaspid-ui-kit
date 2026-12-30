import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Assignee selection / Relocations. Supply a profile with three objects and three stages. */
export type MoveOwnerProps = CompositionProps

const definition = {
  name: 'MoveOwner',
  group: 'app-move',
  title: 'Assignee selection | Relocations',
  preset: ['assign'],
} as const

export function MoveOwnerView(props: MoveOwnerProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
