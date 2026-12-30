import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Selection rule / Subscriptions and licences. Supply a profile with three objects and three stages. */
export type LicenseRuleProps = CompositionProps

const definition = {
  name: 'LicenseRule',
  group: 'app-license',
  title: 'Selection rule | Subscriptions and licences',
  preset: ['filter'],
} as const

export function LicenseRuleView(props: LicenseRuleProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
