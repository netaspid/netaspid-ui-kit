import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Map of events / The power grid. Supply a profile with three objects and three stages. */
export type GridAnomalyMapProps = CompositionProps & NavigationProps

const definition = {
  name: 'GridAnomalyMap',
  group: 'app-grid',
  title: 'Map of events | The power grid',
  preset: ['special0'],
} as const

export function GridAnomalyMapView(props: GridAnomalyMapProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
