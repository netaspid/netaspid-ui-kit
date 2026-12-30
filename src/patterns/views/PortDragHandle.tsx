import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Stops / Maritime logistics. Supply a profile with three objects and three stages. */
export type PortDragHandleProps = CompositionProps & NavigationProps

const definition = {
  name: 'PortDragHandle',
  group: 'app-port',
  title: 'Stops | Maritime logistics',
  preset: ['special4'],
} as const

export function PortDragHandleView(props: PortDragHandleProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
