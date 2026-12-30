import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Selection rule / Translations. Supply a profile with three objects and three stages. */
export type LocaleRuleProps = CompositionProps

const definition = {
  name: 'LocaleRule',
  group: 'app-locale',
  title: 'Selection rule | Translations',
  preset: ['filter'],
} as const

export function LocaleRuleView(props: LocaleRuleProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
