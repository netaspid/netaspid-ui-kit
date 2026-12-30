import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Analytics dashboard / Fleet management. Supply a profile with three objects and three stages. */
export type FleetSignalProps = CompositionProps

const definition = {
  name: 'FleetSignal',
  group: 'app-fleet',
  title: 'Analytics dashboard | Fleet management',
  preset: ['trend'],
} as const

export function FleetSignalView(props: FleetSignalProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
