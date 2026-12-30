import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Stops / Relocations. Supply a profile with three objects and three stages. */
export type MoveDragHandleProps = CompositionProps & NavigationProps

const definition = {
  name: 'MoveDragHandle',
  group: 'app-move',
  title: 'Stops | Relocations',
  preset: ['special4'],
} as const

export function MoveDragHandleView(props: MoveDragHandleProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
