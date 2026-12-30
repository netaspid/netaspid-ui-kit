import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Editing / Designing. Supply a profile with three objects and three stages. */
export type DesignMentionsProps = CompositionProps & NavigationProps

const definition = {
  name: 'DesignMentions',
  group: 'app-design',
  title: 'Editing | Designing',
  preset: ['special2'],
} as const

export function DesignMentionsView(props: DesignMentionsProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
