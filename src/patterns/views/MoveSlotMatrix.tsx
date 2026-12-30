import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Placement / Relocations. Supply a profile with three objects and three stages. */
export type MoveSlotMatrixProps = CompositionProps & NavigationProps

const definition = {
  name: 'MoveSlotMatrix',
  group: 'app-move',
  title: 'Placement | Relocations',
  preset: ['special2'],
} as const

export function MoveSlotMatrixView(props: MoveSlotMatrixProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
