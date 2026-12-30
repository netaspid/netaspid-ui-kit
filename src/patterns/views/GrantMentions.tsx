import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Editing / Grants. Supply a profile with three objects and three stages. */
export type GrantMentionsProps = CompositionProps & NavigationProps

const definition = {
  name: 'GrantMentions',
  group: 'app-grant',
  title: 'Editing | Grants',
  preset: ['special2'],
} as const

export function GrantMentionsView(props: GrantMentionsProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
