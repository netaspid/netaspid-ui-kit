import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Map of events / Telecom. Supply a profile with three objects and three stages. */
export type TowerAnomalyMapProps = CompositionProps & NavigationProps

const definition = {
  name: 'TowerAnomalyMap',
  group: 'app-tower',
  title: 'Map of events | Telecom',
  preset: ['special0'],
} as const

export function TowerAnomalyMapView(props: TowerAnomalyMapProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
