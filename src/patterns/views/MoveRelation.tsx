import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Related item / Relocations. Supply a profile with three objects and three stages. */
export type MoveRelationProps = CompositionProps

const definition = {
  name: 'MoveRelation',
  group: 'app-move',
  title: 'Related item | Relocations',
  preset: ['relation'],
} as const

export function MoveRelationView(props: MoveRelationProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
