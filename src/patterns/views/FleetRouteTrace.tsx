import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Map / Fleet management. Supply a profile with three objects and three stages. */
export type FleetRouteTraceProps = CompositionProps & NavigationProps

const definition = {
  name: 'FleetRouteTrace',
  group: 'app-fleet',
  title: 'Map | Fleet management',
  preset: ['special0'],
} as const

export function FleetRouteTraceView(props: FleetRouteTraceProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
