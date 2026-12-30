import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Pathway / Fleet management. Supply a profile with three objects and three stages. */
export type FleetRouteStopsProps = CompositionProps & NavigationProps

const definition = {
  name: 'FleetRouteStops',
  group: 'app-fleet',
  title: 'Pathway | Fleet management',
  preset: ['special1'],
} as const

export function FleetRouteStopsView(props: FleetRouteStopsProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
