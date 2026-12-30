import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Map of events / Solar power. Supply a profile with three objects and three stages. */
export type SolarAnomalyMapProps = CompositionProps & NavigationProps

const definition = {
  name: 'SolarAnomalyMap',
  group: 'app-solar',
  title: 'Map of events | Solar power',
  preset: ['special0'],
} as const

export function SolarAnomalyMapView(props: SolarAnomalyMapProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
