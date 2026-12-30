import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Related item / Restaurant. Supply a profile with three objects and three stages. */
export type TableRelationProps = CompositionProps

const definition = {
  name: 'TableRelation',
  group: 'app-table',
  title: 'Related item | Restaurant',
  preset: ['relation'],
} as const

export function TableRelationView(props: TableRelationProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
