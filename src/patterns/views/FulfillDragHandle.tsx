import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Stops / Warehouse and equipment. Supply a profile with three objects and three stages. */
export type FulfillDragHandleProps = CompositionProps & NavigationProps

const definition = {
  name: 'FulfillDragHandle',
  group: 'app-fulfill',
  title: 'Stops | Warehouse and equipment',
  preset: ['special4'],
} as const

export function FulfillDragHandleView(props: FulfillDragHandleProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
