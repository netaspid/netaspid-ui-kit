import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Change preview / Streaming. Supply a profile with three objects and three stages. */
export type StreamChangesProps = CompositionProps

const definition = {
  name: 'StreamChanges',
  group: 'app-stream',
  title: 'Change preview | Streaming',
  preset: ['audit'],
} as const

export function StreamChangesView(props: StreamChangesProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
