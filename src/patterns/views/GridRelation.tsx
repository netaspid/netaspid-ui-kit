import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Related item / The power grid. Supply a profile with three objects and three stages. */
export type GridRelationProps = CompositionProps

const definition = {
  name: 'GridRelation',
  group: 'app-grid',
  title: 'Related item | The power grid',
  preset: ['relation'],
} as const

export function GridRelationView(props: GridRelationProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
