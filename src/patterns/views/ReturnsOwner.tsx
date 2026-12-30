import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Assignee selection / Reverse logistics. Supply a profile with three objects and three stages. */
export type ReturnsOwnerProps = CompositionProps

const definition = {
  name: 'ReturnsOwner',
  group: 'app-returns',
  title: 'Assignee selection | Reverse logistics',
  preset: ['assign'],
} as const

export function ReturnsOwnerView(props: ReturnsOwnerProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
