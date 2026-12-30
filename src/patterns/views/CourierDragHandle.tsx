import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Stops / Courier delivery. Supply a profile with three objects and three stages. */
export type CourierDragHandleProps = CompositionProps & NavigationProps

const definition = {
  name: 'CourierDragHandle',
  group: 'app-courier',
  title: 'Stops | Courier delivery',
  preset: ['special4'],
} as const

export function CourierDragHandleView(props: CourierDragHandleProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
