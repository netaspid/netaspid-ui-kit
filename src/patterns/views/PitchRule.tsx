import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Selection rule / Advertising agency. Supply a profile with three objects and three stages. */
export type PitchRuleProps = CompositionProps

const definition = {
  name: 'PitchRule',
  group: 'app-pitch',
  title: 'Selection rule | Advertising agency',
  preset: ['filter'],
} as const

export function PitchRuleView(props: PitchRuleProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
