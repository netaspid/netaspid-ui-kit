import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Analytics dashboard / Air quality. Supply a profile with three objects and three stages. */
export type AirSignalProps = CompositionProps

const definition = {
  name: 'AirSignal',
  group: 'app-air',
  title: 'Analytics dashboard | Air quality',
  preset: ['trend'],
} as const

export function AirSignalView(props: AirSignalProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
