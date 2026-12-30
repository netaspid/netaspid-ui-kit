import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Map / The railway. Supply a profile with three objects and three stages. */
export type RailRouteTraceProps = CompositionProps & NavigationProps

const definition = {
  name: 'RailRouteTrace',
  group: 'app-rail',
  title: 'Map | The railway',
  preset: ['special0'],
} as const

export function RailRouteTraceView(props: RailRouteTraceProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
