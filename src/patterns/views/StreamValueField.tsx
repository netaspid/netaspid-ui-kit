import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Baseline deviation / Streaming. Supply a profile with three objects and three stages. */
export type StreamValueFieldProps = CompositionProps

const definition = {
  name: 'StreamValueField',
  group: 'app-stream',
  title: 'Baseline deviation | Streaming',
  preset: ['unit'],
} as const

export function StreamValueFieldView(props: StreamValueFieldProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
