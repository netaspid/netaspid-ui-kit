import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Analytics dashboard / Maritime logistics. Supply a profile with three objects and three stages. */
export type PortSignalProps = CompositionProps

const definition = {
  name: 'PortSignal',
  group: 'app-port',
  title: 'Analytics dashboard | Maritime logistics',
  preset: ['trend'],
} as const

export function PortSignalView(props: PortSignalProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
