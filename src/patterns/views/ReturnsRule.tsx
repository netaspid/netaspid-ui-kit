import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Selection rule / Reverse logistics. Supply a profile with three objects and three stages. */
export type ReturnsRuleProps = CompositionProps

const definition = {
  name: 'ReturnsRule',
  group: 'app-returns',
  title: 'Selection rule | Reverse logistics',
  preset: ['filter'],
} as const

export function ReturnsRuleView(props: ReturnsRuleProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
