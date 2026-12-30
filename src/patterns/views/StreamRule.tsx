import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Selection rule / Streaming. Supply a profile with three objects and three stages. */
export type StreamRuleProps = CompositionProps

const definition = {
  name: 'StreamRule',
  group: 'app-stream',
  title: 'Selection rule | Streaming',
  preset: ['filter'],
} as const

export function StreamRuleView(props: StreamRuleProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
