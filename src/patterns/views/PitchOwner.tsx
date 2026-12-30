import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Assignee selection / Advertising agency. Supply a profile with three objects and three stages. */
export type PitchOwnerProps = CompositionProps

const definition = {
  name: 'PitchOwner',
  group: 'app-pitch',
  title: 'Assignee selection | Advertising agency',
  preset: ['assign'],
} as const

export function PitchOwnerView(props: PitchOwnerProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
