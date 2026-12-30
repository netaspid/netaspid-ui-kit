import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Map / Transportation. Supply a profile with three objects and three stages. */
export type CargoRouteTraceProps = CompositionProps & NavigationProps

const definition = {
  name: 'CargoRouteTrace',
  group: 'app-cargo',
  title: 'Map | Transportation',
  preset: ['special0'],
} as const

export function CargoRouteTraceView(props: CargoRouteTraceProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
