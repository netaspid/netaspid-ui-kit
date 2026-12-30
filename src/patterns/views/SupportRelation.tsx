import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Related item / Support. Supply a profile with three objects and three stages. */
export type SupportRelationProps = CompositionProps

const definition = {
  name: 'SupportRelation',
  group: 'app-support',
  title: 'Related item | Support',
  preset: ['relation'],
} as const

export function SupportRelationView(props: SupportRelationProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
