import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Selection rule / Banking. Supply a profile with three objects and three stages. */
export type AccountRuleProps = CompositionProps

const definition = {
  name: 'AccountRule',
  group: 'app-account',
  title: 'Selection rule | Banking',
  preset: ['filter'],
} as const

export function AccountRuleView(props: AccountRuleProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
