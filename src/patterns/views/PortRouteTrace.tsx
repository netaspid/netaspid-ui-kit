import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Map / Maritime logistics. Supply a profile with three objects and three stages. */
export type PortRouteTraceProps = CompositionProps & NavigationProps

const definition = {
  name: 'PortRouteTrace',
  group: 'app-port',
  title: 'Map | Maritime logistics',
  preset: ['special0'],
} as const

export function PortRouteTraceView(props: PortRouteTraceProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
