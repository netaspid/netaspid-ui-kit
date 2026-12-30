import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Analytics dashboard / The power grid. Supply a profile with three objects and three stages. */
export type GridSignalProps = CompositionProps

const definition = {
  name: 'GridSignal',
  group: 'app-grid',
  title: 'Analytics dashboard | The power grid',
  preset: ['trend'],
} as const

export function GridSignalView(props: GridSignalProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
