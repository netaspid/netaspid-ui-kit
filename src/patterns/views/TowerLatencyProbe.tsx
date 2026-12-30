import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Measurement / Telecom. Supply a profile with three objects and three stages. */
export type TowerLatencyProbeProps = CompositionProps & NavigationProps

const definition = {
  name: 'TowerLatencyProbe',
  group: 'app-tower',
  title: 'Measurement | Telecom',
  preset: ['special2'],
} as const

export function TowerLatencyProbeView(props: TowerLatencyProbeProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
