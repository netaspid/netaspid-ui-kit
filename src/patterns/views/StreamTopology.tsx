import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Links / Streaming. Supply a profile with three objects and three stages. */
export type StreamTopologyProps = CompositionProps & NavigationProps

const definition = {
  name: 'StreamTopology',
  group: 'app-stream',
  title: 'Links | Streaming',
  preset: ['special5'],
} as const

export function StreamTopologyView(props: StreamTopologyProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
