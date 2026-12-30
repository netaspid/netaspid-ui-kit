import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Related item / Warehouse and equipment. Supply a profile with three objects and three stages. */
export type FulfillRelationProps = CompositionProps

const definition = {
  name: 'FulfillRelation',
  group: 'app-fulfill',
  title: 'Related item | Warehouse and equipment',
  preset: ['relation'],
} as const

export function FulfillRelationView(props: FulfillRelationProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
