import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Assignee selection / Designing. Supply a profile with three objects and three stages. */
export type DesignOwnerProps = CompositionProps

const definition = {
  name: 'DesignOwner',
  group: 'app-design',
  title: 'Assignee selection | Designing',
  preset: ['assign'],
} as const

export function DesignOwnerView(props: DesignOwnerProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
