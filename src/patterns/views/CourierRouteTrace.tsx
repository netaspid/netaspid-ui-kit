import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Map / Courier delivery. Supply a profile with three objects and three stages. */
export type CourierRouteTraceProps = CompositionProps & NavigationProps

const definition = {
  name: 'CourierRouteTrace',
  group: 'app-courier',
  title: 'Map | Courier delivery',
  preset: ['special0'],
} as const

export function CourierRouteTraceView(props: CourierRouteTraceProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
