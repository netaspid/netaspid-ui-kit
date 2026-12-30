import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Placement / Maritime logistics. Supply a profile with three objects and three stages. */
export type PortSlotMatrixProps = CompositionProps & NavigationProps

const definition = {
  name: 'PortSlotMatrix',
  group: 'app-port',
  title: 'Placement | Maritime logistics',
  preset: ['special2'],
} as const

export function PortSlotMatrixView(props: PortSlotMatrixProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
