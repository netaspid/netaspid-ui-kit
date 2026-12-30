import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Selection rule / Photo studios. Supply a profile with three objects and three stages. */
export type StudioRuleProps = CompositionProps

const definition = {
  name: 'StudioRule',
  group: 'app-studio',
  title: 'Selection rule | Photo studios',
  preset: ['filter'],
} as const

export function StudioRuleView(props: StudioRuleProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
