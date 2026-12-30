import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Map / Relocations. Supply a profile with three objects and three stages. */
export type MoveRouteTraceProps = CompositionProps & NavigationProps

const definition = {
  name: 'MoveRouteTrace',
  group: 'app-move',
  title: 'Map | Relocations',
  preset: ['special0'],
} as const

export function MoveRouteTraceView(props: MoveRouteTraceProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
