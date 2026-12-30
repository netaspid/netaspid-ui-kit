import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Analytics dashboard / Advertising agency. Supply a profile with three objects and three stages. */
export type PitchSignalProps = CompositionProps

const definition = {
  name: 'PitchSignal',
  group: 'app-pitch',
  title: 'Analytics dashboard | Advertising agency',
  preset: ['trend'],
} as const

export function PitchSignalView(props: PitchSignalProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
