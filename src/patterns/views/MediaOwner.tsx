import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Assignee selection / Media planning. Supply a profile with three objects and three stages. */
export type MediaOwnerProps = CompositionProps

const definition = {
  name: 'MediaOwner',
  group: 'app-media',
  title: 'Assignee selection | Media planning',
  preset: ['assign'],
} as const

export function MediaOwnerView(props: MediaOwnerProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
