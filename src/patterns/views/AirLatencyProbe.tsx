import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Measurement / Air quality. Supply a profile with three objects and three stages. */
export type AirLatencyProbeProps = CompositionProps & NavigationProps

const definition = {
  name: 'AirLatencyProbe',
  group: 'app-air',
  title: 'Measurement | Air quality',
  preset: ['special2'],
} as const

export function AirLatencyProbeView(props: AirLatencyProbeProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
