import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Pathway / The railway. Supply a profile with three objects and three stages. */
export type RailRouteStopsProps = CompositionProps & NavigationProps

const definition = {
  name: 'RailRouteStops',
  group: 'app-rail',
  title: 'Pathway | The railway',
  preset: ['special1'],
} as const

export function RailRouteStopsView(props: RailRouteStopsProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
