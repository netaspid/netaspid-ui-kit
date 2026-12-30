import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Stops / The railway. Supply a profile with three objects and three stages. */
export type RailDragHandleProps = CompositionProps & NavigationProps

const definition = {
  name: 'RailDragHandle',
  group: 'app-rail',
  title: 'Stops | The railway',
  preset: ['special4'],
} as const

export function RailDragHandleView(props: RailDragHandleProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
