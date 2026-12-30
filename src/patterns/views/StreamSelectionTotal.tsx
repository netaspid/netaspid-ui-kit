import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Selection total / Streaming. Supply a profile with three objects and three stages. */
export type StreamSelectionTotalProps = CompositionProps

const definition = {
  name: 'StreamSelectionTotal',
  group: 'app-stream',
  title: 'Selection total | Streaming',
  preset: ['sum'],
} as const

export function StreamSelectionTotalView(props: StreamSelectionTotalProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
