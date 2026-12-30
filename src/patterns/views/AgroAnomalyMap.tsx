import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Map of events / Greenhouses. Supply a profile with three objects and three stages. */
export type AgroAnomalyMapProps = CompositionProps & NavigationProps

const definition = {
  name: 'AgroAnomalyMap',
  group: 'app-agro',
  title: 'Map of events | Greenhouses',
  preset: ['special0'],
} as const

export function AgroAnomalyMapView(props: AgroAnomalyMapProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
