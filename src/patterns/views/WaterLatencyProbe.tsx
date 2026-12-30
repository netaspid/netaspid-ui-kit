import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Measurement / Water supply. Supply a profile with three objects and three stages. */
export type WaterLatencyProbeProps = CompositionProps & NavigationProps

const definition = {
  name: 'WaterLatencyProbe',
  group: 'app-water',
  title: 'Measurement | Water supply',
  preset: ['special2'],
} as const

export function WaterLatencyProbeView(props: WaterLatencyProbeProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
