import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Map of events / Air quality. Supply a profile with three objects and three stages. */
export type AirAnomalyMapProps = CompositionProps & NavigationProps

const definition = {
  name: 'AirAnomalyMap',
  group: 'app-air',
  title: 'Map of events | Air quality',
  preset: ['special0'],
} as const

export function AirAnomalyMapView(props: AirAnomalyMapProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
