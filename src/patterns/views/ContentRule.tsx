import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Selection rule / Editorial. Supply a profile with three objects and three stages. */
export type ContentRuleProps = CompositionProps

const definition = {
  name: 'ContentRule',
  group: 'app-content',
  title: 'Selection rule | Editorial',
  preset: ['filter'],
} as const

export function ContentRuleView(props: ContentRuleProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
