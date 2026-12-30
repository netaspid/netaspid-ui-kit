import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Completeness check / Relocations. Supply a profile with three objects and three stages. */
export type MoveChecklistProps = CompositionProps

const definition = {
  name: 'MoveChecklist',
  group: 'app-move',
  title: 'Completeness check | Relocations',
  preset: ['quality'],
} as const

export function MoveChecklistView(props: MoveChecklistProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
