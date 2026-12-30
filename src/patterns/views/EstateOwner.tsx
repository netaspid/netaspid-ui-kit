import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Assignee selection / Real estate. Supply a profile with three objects and three stages. */
export type EstateOwnerProps = CompositionProps

const definition = {
  name: 'EstateOwner',
  group: 'app-estate',
  title: 'Assignee selection | Real estate',
  preset: ['assign'],
} as const

export function EstateOwnerView(props: EstateOwnerProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
