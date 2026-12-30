import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Measurement / Solar power. Supply a profile with three objects and three stages. */
export type SolarLatencyProbeProps = CompositionProps & NavigationProps

const definition = {
  name: 'SolarLatencyProbe',
  group: 'app-solar',
  title: 'Measurement | Solar power',
  preset: ['special2'],
} as const

export function SolarLatencyProbeView(props: SolarLatencyProbeProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
