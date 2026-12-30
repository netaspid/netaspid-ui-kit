import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Stops / Reverse logistics. Supply a profile with three objects and three stages. */
export type ReturnsDragHandleProps = CompositionProps & NavigationProps

const definition = {
  name: 'ReturnsDragHandle',
  group: 'app-returns',
  title: 'Stops | Reverse logistics',
  preset: ['special4'],
} as const

export function ReturnsDragHandleView(props: ReturnsDragHandleProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
