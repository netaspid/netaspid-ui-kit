import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Map of events / Streaming. Supply a profile with three objects and three stages. */
export type StreamAnomalyMapProps = CompositionProps & NavigationProps

const definition = {
  name: 'StreamAnomalyMap',
  group: 'app-stream',
  title: 'Map of events | Streaming',
  preset: ['special0'],
} as const

export function StreamAnomalyMapView(props: StreamAnomalyMapProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
