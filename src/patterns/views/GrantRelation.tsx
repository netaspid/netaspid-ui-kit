import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Related item / Grants. Supply a profile with three objects and three stages. */
export type GrantRelationProps = CompositionProps

const definition = {
  name: 'GrantRelation',
  group: 'app-grant',
  title: 'Related item | Grants',
  preset: ['relation'],
} as const

export function GrantRelationView(props: GrantRelationProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
