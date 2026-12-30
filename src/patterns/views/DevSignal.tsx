import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Analytics dashboard / Development of software. Supply a profile with three objects and three stages. */
export type DevSignalProps = CompositionProps

const definition = {
  name: 'DevSignal',
  group: 'app-dev',
  title: 'Analytics dashboard | Development of software',
  preset: ['trend'],
} as const

export function DevSignalView(props: DevSignalProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
