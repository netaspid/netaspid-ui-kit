import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Map of events / Water supply. Supply a profile with three objects and three stages. */
export type WaterAnomalyMapProps = CompositionProps & NavigationProps

const definition = {
  name: 'WaterAnomalyMap',
  group: 'app-water',
  title: 'Map of events | Water supply',
  preset: ['special0'],
} as const

export function WaterAnomalyMapView(props: WaterAnomalyMapProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
