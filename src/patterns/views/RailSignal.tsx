import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Analytics dashboard / The railway. Supply a profile with three objects and three stages. */
export type RailSignalProps = CompositionProps

const definition = {
  name: 'RailSignal',
  group: 'app-rail',
  title: 'Analytics dashboard | The railway',
  preset: ['trend'],
} as const

export function RailSignalView(props: RailSignalProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
