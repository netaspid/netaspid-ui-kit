import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Assignee selection / Editorial. Supply a profile with three objects and three stages. */
export type ContentOwnerProps = CompositionProps

const definition = {
  name: 'ContentOwner',
  group: 'app-content',
  title: 'Assignee selection | Editorial',
  preset: ['assign'],
} as const

export function ContentOwnerView(props: ContentOwnerProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
