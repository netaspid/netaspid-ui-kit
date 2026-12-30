import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Map / On-site service. Supply a profile with three objects and three stages. */
export type FieldRouteTraceProps = CompositionProps & NavigationProps

const definition = {
  name: 'FieldRouteTrace',
  group: 'app-field',
  title: 'Map | On-site service',
  preset: ['special0'],
} as const

export function FieldRouteTraceView(props: FieldRouteTraceProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
