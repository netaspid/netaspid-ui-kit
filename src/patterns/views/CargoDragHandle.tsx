import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Stops / Transportation. Supply a profile with three objects and three stages. */
export type CargoDragHandleProps = CompositionProps & NavigationProps

const definition = {
  name: 'CargoDragHandle',
  group: 'app-cargo',
  title: 'Stops | Transportation',
  preset: ['special4'],
} as const

export function CargoDragHandleView(props: CargoDragHandleProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
