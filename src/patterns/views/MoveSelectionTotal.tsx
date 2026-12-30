import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Selection total / Relocations. Supply a profile with three objects and three stages. */
export type MoveSelectionTotalProps = CompositionProps

const definition = {
  name: 'MoveSelectionTotal',
  group: 'app-move',
  title: 'Selection total | Relocations',
  preset: ['sum'],
} as const

export function MoveSelectionTotalView(props: MoveSelectionTotalProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
