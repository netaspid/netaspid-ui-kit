import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Assignee selection / Telecom. Supply a profile with three objects and three stages. */
export type TowerOwnerProps = CompositionProps

const definition = {
  name: 'TowerOwner',
  group: 'app-tower',
  title: 'Assignee selection | Telecom',
  preset: ['assign'],
} as const

export function TowerOwnerView(props: TowerOwnerProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
