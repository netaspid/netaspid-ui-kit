import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Analytics dashboard / Media planning. Supply a profile with three objects and three stages. */
export type MediaSignalProps = CompositionProps

const definition = {
  name: 'MediaSignal',
  group: 'app-media',
  title: 'Analytics dashboard | Media planning',
  preset: ['trend'],
} as const

export function MediaSignalView(props: MediaSignalProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
