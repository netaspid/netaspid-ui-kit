import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** History / Streaming. Supply a profile with three objects and three stages. */
export type StreamEventRibbonProps = CompositionProps & NavigationProps

const definition = {
  name: 'StreamEventRibbon',
  group: 'app-stream',
  title: 'History | Streaming',
  preset: ['special3'],
} as const

export function StreamEventRibbonView(props: StreamEventRibbonProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
