import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Selection rule / Assembling systems. Supply a profile with three objects and three stages. */
export type BuildRuleProps = CompositionProps

const definition = {
  name: 'BuildRule',
  group: 'app-build',
  title: 'Selection rule | Assembling systems',
  preset: ['filter'],
} as const

export function BuildRuleView(props: BuildRuleProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
