import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Signal threshold / Streaming. Supply a profile with three objects and three stages. */
export type StreamThresholdsProps = CompositionProps & NavigationProps

const definition = {
  name: 'StreamThresholds',
  group: 'app-stream',
  title: 'Signal threshold | Streaming',
  preset: ['special1'],
} as const

export function StreamThresholdsView(props: StreamThresholdsProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
