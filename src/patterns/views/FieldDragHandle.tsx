import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Stops / On-site service. Supply a profile with three objects and three stages. */
export type FieldDragHandleProps = CompositionProps & NavigationProps

const definition = {
  name: 'FieldDragHandle',
  group: 'app-field',
  title: 'Stops | On-site service',
  preset: ['special4'],
} as const

export function FieldDragHandleView(props: FieldDragHandleProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
