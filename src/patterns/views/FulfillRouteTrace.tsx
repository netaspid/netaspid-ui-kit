import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Map / Warehouse and equipment. Supply a profile with three objects and three stages. */
export type FulfillRouteTraceProps = CompositionProps & NavigationProps

const definition = {
  name: 'FulfillRouteTrace',
  group: 'app-fulfill',
  title: 'Map | Warehouse and equipment',
  preset: ['special0'],
} as const

export function FulfillRouteTraceView(props: FulfillRouteTraceProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
