import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Placement / Reverse logistics. Supply a profile with three objects and three stages. */
export type ReturnsSlotMatrixProps = CompositionProps & NavigationProps

const definition = {
  name: 'ReturnsSlotMatrix',
  group: 'app-returns',
  title: 'Placement | Reverse logistics',
  preset: ['special2'],
} as const

export function ReturnsSlotMatrixView(props: ReturnsSlotMatrixProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
