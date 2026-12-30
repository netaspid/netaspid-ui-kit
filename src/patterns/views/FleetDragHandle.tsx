import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Stops / Fleet management. Supply a profile with three objects and three stages. */
export type FleetDragHandleProps = CompositionProps & NavigationProps

const definition = {
  name: 'FleetDragHandle',
  group: 'app-fleet',
  title: 'Stops | Fleet management',
  preset: ['special4'],
} as const

export function FleetDragHandleView(props: FleetDragHandleProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
