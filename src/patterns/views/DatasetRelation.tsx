import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Related item / Data markup. Supply a profile with three objects and three stages. */
export type DatasetRelationProps = CompositionProps

const definition = {
  name: 'DatasetRelation',
  group: 'app-dataset',
  title: 'Related item | Data markup',
  preset: ['relation'],
} as const

export function DatasetRelationView(props: DatasetRelationProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
