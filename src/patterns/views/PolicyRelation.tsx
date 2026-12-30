import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Related item / Insurance. Supply a profile with three objects and three stages. */
export type PolicyRelationProps = CompositionProps

const definition = {
  name: 'PolicyRelation',
  group: 'app-policy',
  title: 'Related item | Insurance',
  preset: ['relation'],
} as const

export function PolicyRelationView(props: PolicyRelationProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
