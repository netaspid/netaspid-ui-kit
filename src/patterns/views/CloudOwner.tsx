import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Assignee selection / Cloud resources. Supply a profile with three objects and three stages. */
export type CloudOwnerProps = CompositionProps

const definition = {
  name: 'CloudOwner',
  group: 'app-cloud',
  title: 'Assignee selection | Cloud resources',
  preset: ['assign'],
} as const

export function CloudOwnerView(props: CloudOwnerProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
