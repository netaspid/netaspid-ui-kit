import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Analytics dashboard / Water supply. Supply a profile with three objects and three stages. */
export type WaterSignalProps = CompositionProps

const definition = {
  name: 'WaterSignal',
  group: 'app-water',
  title: 'Analytics dashboard | Water supply',
  preset: ['trend'],
} as const

export function WaterSignalView(props: WaterSignalProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
