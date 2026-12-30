import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Related item / On-site service. Supply a profile with three objects and three stages. */
export type FieldRelationProps = CompositionProps

const definition = {
  name: 'FieldRelation',
  group: 'app-field',
  title: 'Related item | On-site service',
  preset: ['relation'],
} as const

export function FieldRelationView(props: FieldRelationProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
