import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Channels / Streaming. Supply a profile with three objects and three stages. */
export type StreamToggleGroupProps = CompositionProps & NavigationProps

const definition = {
  name: 'StreamToggleGroup',
  group: 'app-stream',
  title: 'Channels | Streaming',
  preset: ['special4'],
} as const

export function StreamToggleGroupView(props: StreamToggleGroupProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
