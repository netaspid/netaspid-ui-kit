import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Pathway / Relocations. Supply a profile with three objects and three stages. */
export type MoveRouteStopsProps = CompositionProps & NavigationProps

const definition = {
  name: 'MoveRouteStops',
  group: 'app-move',
  title: 'Pathway | Relocations',
  preset: ['special1'],
} as const

export function MoveRouteStopsView(props: MoveRouteStopsProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
