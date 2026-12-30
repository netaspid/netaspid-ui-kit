import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Map / Reverse logistics. Supply a profile with three objects and three stages. */
export type ReturnsRouteTraceProps = CompositionProps & NavigationProps

const definition = {
  name: 'ReturnsRouteTrace',
  group: 'app-returns',
  title: 'Map | Reverse logistics',
  preset: ['special0'],
} as const

export function ReturnsRouteTraceView(props: ReturnsRouteTraceProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
