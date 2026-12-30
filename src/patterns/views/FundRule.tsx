import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Selection rule / Charity. Supply a profile with three objects and three stages. */
export type FundRuleProps = CompositionProps

const definition = {
  name: 'FundRule',
  group: 'app-fund',
  title: 'Selection rule | Charity',
  preset: ['filter'],
} as const

export function FundRuleView(props: FundRuleProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
