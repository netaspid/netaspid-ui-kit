import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Selection rule / Staff adaptation. Supply a profile with three objects and three stages. */
export type OnboardRuleProps = CompositionProps

const definition = {
  name: 'OnboardRule',
  group: 'app-onboard',
  title: 'Selection rule | Staff adaptation',
  preset: ['filter'],
} as const

export function OnboardRuleView(props: OnboardRuleProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
