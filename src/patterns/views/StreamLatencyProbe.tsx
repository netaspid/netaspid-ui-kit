import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Measurement / Streaming. Supply a profile with three objects and three stages. */
export type StreamLatencyProbeProps = CompositionProps & NavigationProps

const definition = {
  name: 'StreamLatencyProbe',
  group: 'app-stream',
  title: 'Measurement | Streaming',
  preset: ['special2'],
} as const

export function StreamLatencyProbeView(props: StreamLatencyProbeProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
