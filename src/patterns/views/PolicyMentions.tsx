import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Editing / Insurance. Supply a profile with three objects and three stages. */
export type PolicyMentionsProps = CompositionProps & NavigationProps

const definition = {
  name: 'PolicyMentions',
  group: 'app-policy',
  title: 'Editing | Insurance',
  preset: ['special2'],
} as const

export function PolicyMentionsView(props: PolicyMentionsProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
