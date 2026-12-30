import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Change preview / Relocations. Supply a profile with three objects and three stages. */
export type MoveChangesProps = CompositionProps

const definition = {
  name: 'MoveChanges',
  group: 'app-move',
  title: 'Change preview | Relocations',
  preset: ['audit'],
} as const

export function MoveChangesView(props: MoveChangesProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
