import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Assignee selection / Assembling systems. Supply a profile with three objects and three stages. */
export type BuildOwnerProps = CompositionProps

const definition = {
  name: 'BuildOwner',
  group: 'app-build',
  title: 'Assignee selection | Assembling systems',
  preset: ['assign'],
} as const

export function BuildOwnerView(props: BuildOwnerProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
