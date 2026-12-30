import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Completeness check / Streaming. Supply a profile with three objects and three stages. */
export type StreamChecklistProps = CompositionProps

const definition = {
  name: 'StreamChecklist',
  group: 'app-stream',
  title: 'Completeness check | Streaming',
  preset: ['quality'],
} as const

export function StreamChecklistView(props: StreamChecklistProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
